# frozen_string_literal: true
require "minitest/autorun"
require "jekyll"
require "nokogiri"

class FinalQuizzesTest < Minitest::Test
  QUIZ_ROUTES = [
    "/study/algorithms/final-quiz/",
    "/study/algorithms/final-quiz-2/",
    "/study/autonomous-driving/final-quiz/",
    "/study/autonomous-driving/final-quiz-2/",
    "/study/speech-and-audio-recognition/final-quiz/"
  ].freeze

  # Stable syllabus anchors. Checking only present groups would miss a topic
  # whose questions were all accidentally removed.
  REQUIRED_TOPIC_TERMS = {
    "algorithms" => ["DFS 그래프", "BFS", "Union-Find", "Union by Rank", "Path Compression",
                     "Kruskal", "Prim", "Dijkstra", "Bellman-Ford", "Kahn", "DFS 위상",
                     "TSP 완전탐색", "Backtracking", "Branch-and-Bound", "Naive", "KMP", "Horspool", "Boyer-Moore", "복잡도"],
    "autonomous-driving" => ["Kalman", "SORT", "MOTA", "ADE", "TNT", "VectorNet",
                             "Neural Motion Planner", "GPT-Driver", "LMDrive", "Epona"],
    "speech-and-audio-recognition" => ["Mel", "Waveform", "PIT", "DCCRN", "FullSubNet", "DPCL", "TasNet/Conv-TasNet",
                                       "DPRNN", "SepFormer", "TF-GridNet", "DAS", "null", "공간 공분산", "Souden",
                                       "Differentiable MVDR", "MIMO-Speech", "FaSNet", "SpatialNet", "GCC-PHAT 지연",
                                       "SRP-PHAT", "MUSIC", "SELDnet", "FDTD", "RIR", "EDC", "C50", "wav_spatial"]
  }.freeze

  def self.site
    @site ||= begin
      site = Jekyll::Site.new(Jekyll.configuration(
        "source" => File.expand_path("..", __dir__), "disable_disk_cache" => true,
        "safe" => true, "strict_front_matter" => true, "quiet" => true
      ))
      site.reset
      site.read
      site.generate
      site.render
      site
    end
  end

  def test_final_review_is_the_only_study_note_linking_each_quiz
    site = self.class.site
    notes = site.collections.fetch("study").docs
    QUIZ_ROUTES.each do |quiz|
      course = quiz.split("/").fetch(2)
      base = "/study/#{course}/"
      review = base + "final-review/"
      page = site.pages.find { |p| p.url == quiz }
      refute_nil page, quiz
      html = Nokogiri::HTML(page.output)
      assert html.at_css("a[href='#{review}']"), "quiz must link back to its review"
      assert_equal [review], notes.select { |d| d.output.include?("href=\"#{quiz}\"") }.map(&:url)
      catalog = Nokogiri::HTML(site.pages.find { |p| p.url == base }.output)
      assert catalog.at_css("[aria-labelledby='final-period'] [data-note-kind='review'] a[href='#{review}']")
      refute catalog.at_css("a[href='#{quiz}']")
      questions = rendered_questions(page)
      prompts = questions.map { |q| q.fetch("prompt").strip }
      assert_equal prompts.uniq, prompts, "#{course}: repeated prompt"
      by_topic = questions.group_by { |q| q.fetch("topic").strip }
      REQUIRED_TOPIC_TERMS.fetch(course).each do |term|
        assert by_topic.keys.any? { |label| label.include?(term) }, "#{course}: missing topic #{term}"
      end
      by_topic.each do |topic, examples|
        refute_empty topic
        refute_match(/\A(?:Lecture\s+)?\d+(?:강)?\z/i, topic, "Use a specific concept or method, not just a lecture number")
        assert_operator examples.size, :>=, 2, "#{course}: #{topic} needs two separate problems"
      end
      forms = html.css("form.quiz-item")
      assert_equal questions.size, forms.size
      groups = html.css("details.quiz-topic")
      assert_equal by_topic.map { |name, qs| "#{name} · #{qs.size} questions" }, groups.map { |g| g.at_css("summary").text }
      assert_equal by_topic.values.map(&:size), groups.map { |g| g.css("form.quiz-item").size }
      assert_equal 1, html.css("details.quiz-topic[open]").size
      ids = html.css(".final-quiz [id]").map { |e| e["id"] }
      assert_equal ids.uniq, ids
      assert forms.any? { |f| f.at_css("input[type='radio']") }
      assert forms.any? { |f| f.at_css("textarea[required]") }
      by_topic.values.flatten.zip(forms).each do |q, form|
        assert form.at_css("legend").text.include?(q.fetch("prompt"))
        box = form.at_css(".quiz-feedback[hidden]")
        assert box && box.text.include?(q.fetch("explanation"))
        if q["choices"]
          answer = q.fetch("answer_index")
          assert_kind_of Integer, answer
          assert_includes 0...q["choices"].size, answer
          assert_equal answer.to_s, form["data-answer"]
          assert_equal q["choices"], form.css("label.quiz-option span").map(&:text)
          assert_equal q["choices"][answer], box.at_css("p.quiz-answer").text.delete_prefix("Answer: ")
          reasons = q.fetch("wrong_reasons")
          assert_equal q["choices"].size, reasons.size
          reasons.each_with_index do |reason, index|
            if index == answer
              assert_nil reason
            else
              assert_kind_of String, reason
              refute_empty reason.strip
              assert_match(/[가-힣]/, reason)
            end
          end
          assert_equal reasons.map(&:to_s), form.css("input[type='radio']").map { |input| input["data-wrong-reason"] }
        elsif q.key?("answer")
          answer = q.fetch("answer")
          tolerance = q.fetch("tolerance")
          assert_kind_of Numeric, answer
          assert_operator tolerance, :>, 0
          assert_equal "number", form["data-kind"]
          assert_equal answer.to_s, form["data-answer"]
          assert_equal tolerance.to_s, form["data-tolerance"]
          assert form.at_css("input[type='text'][inputmode='decimal'][data-response][required]")
          unit = q.fetch("unit_label", q["unit"])
          if unit
            assert_equal unit, form.at_css(".quiz-unit")&.text
          else
            assert_nil form.at_css(".quiz-unit")
          end
          assert box.text.include?(q.fetch("answer_display", answer.to_s))
        else
          assert_equal "written", form["data-kind"]
          assert box.text.include?(q.fetch("sample"))
          self_grade = box.at_css("fieldset.quiz-self-grade")
          refute_nil self_grade
          assert_equal "Self-grade this response", self_grade.at_css("legend")&.text
          grade_buttons = self_grade.css("button[type='button'][data-self-grade]")
          assert_equal %w[correct incorrect], grade_buttons.map { |button| button["data-self-grade"] }
          assert grade_buttons.all? { |button| button["aria-pressed"] == "false" }
        end
        detail = form.at_css("[data-answer-detail][hidden]")
        assert detail, "each question needs a resettable answer-detail region"
      end
      if course == "speech-and-audio-recognition"
        assert_operator questions.count { |q| q.key?("answer") }, :>=, 5, "Preserve calculation practice"
      end
    end
  end

  def test_second_sets_have_new_prompts_and_calculation_practice
    %w[algorithms autonomous-driving].each do |course|
      first, second = %w[final-quiz final-quiz-2].map do |slug|
        self.class.site.pages.find { |page| page.url == "/study/#{course}/#{slug}/" }.data.fetch("quiz_questions")
      end
      if course == "algorithms"
        assert_equal first.map { |q| q.fetch("topic") }.uniq.sort, second.map { |q| q.fetch("topic") }.uniq.sort
      end
      assert_empty first.map { |q| q.fetch("prompt").strip } & second.map { |q| q.fetch("prompt").strip }, course
      assert second.any? { |q| q.key?("answer") }, "#{course} Set 2 must include numeric responses as well"
      next unless course == "autonomous-driving"

      second.select { |q| q.key?("answer") && q["unit"] && q["answer_display"] }.each do |q|
        refute q["answer_display"].to_s.end_with?(q["unit"]), "The quiz template appends the unit: #{q['prompt']}"
      end
    end
  end

  def test_each_final_quiz_uses_at_least_one_visible_input_figure
    QUIZ_ROUTES.each do |route|
      page = self.class.site.pages.find { |candidate| candidate.url == route }
      questions = rendered_questions(page)
      html = Nokogiri::HTML(page.output)
      forms = html.css("form.quiz-item")
      illustrated = questions.each_index.select { |index| questions[index]["input_figure"] }

      refute_empty illustrated, "#{route}: expected at least one question with an input figure"
      illustrated.each do |index|
        question = questions[index]
        figure = question.fetch("input_figure")
        rendered = forms[index].at_css("fieldset figure.quiz-figure")
        assert_valid_rendered_figure(figure, rendered, "#{route}: #{question.fetch("topic")} input")
        refute forms[index].at_css(".quiz-feedback figure img[src='#{figure.fetch("src")}']"),
               "#{route}: input figure must be visible before feedback"
      end
    end
  end

  def test_solution_visuals_render_only_inside_hidden_feedback
    QUIZ_ROUTES.each do |route|
      page = self.class.site.pages.find { |candidate| candidate.url == route }
      questions = rendered_questions(page)
      forms = Nokogiri::HTML(page.output).css("form.quiz-item")

      questions.zip(forms).each do |question, form|
        feedback = form.at_css(".quiz-feedback[hidden]")
        if question["solution_figure"]
          rendered = feedback.at_css("figure.quiz-figure")
          assert_valid_rendered_figure(question.fetch("solution_figure"), rendered,
                                       "#{route}: #{question.fetch("topic")} solution")
          refute form.at_css("fieldset figure img[src='#{question.dig("solution_figure", "src")}']"),
                 "#{route}: solution figure leaked before grading"
        end
        next unless question["solution_table"]

        data = question.fetch("solution_table")
        headers = data.fetch("headers")
        rows = data.fetch("rows")
        refute_empty headers
        refute_empty rows
        assert rows.all? { |row| row.size == headers.size }, "#{route}: solution table has ragged rows"
        table = feedback.at_css("table.quiz-solution-table")
        refute_nil table, "#{route}: solution table did not render"
        assert_equal data.fetch("caption"), table.at_css("caption")&.text
        assert_equal headers, table.css("thead th").map(&:text)
        assert_equal rows.map { |row| row.map(&:to_s) },
                     table.css("tbody tr").map { |row| row.css("td").map(&:text) }
        refute form.at_css("fieldset table.quiz-solution-table"),
               "#{route}: solution table leaked before grading"
      end
    end
  end

  def test_dijkstra_relaxation_question_has_graph_and_verified_trace
    page = self.class.site.pages.find { |candidate| candidate.url == "/study/algorithms/final-quiz-2/" }
    questions = rendered_questions(page)
    index = questions.index do |question|
      question["topic"] == "Dijkstra" && question["answer"] == 7 &&
        question["prompt"].include?("relaxation")
    end
    refute_nil index, "Dijkstra relaxation-count question is missing"

    question = questions[index]
    refute_nil question["input_figure"], "Dijkstra trace needs a visible graph"
    table = question.fetch("solution_table")
    assert_equal %w[2 2 2 1 0], table.fetch("rows").map { |row| row.last.to_s }
    assert_equal question.fetch("answer"), table.fetch("rows").sum { |row| row.last.to_i }

    form = Nokogiri::HTML(page.output).css("form.quiz-item")[index]
    assert form.at_css("fieldset figure.quiz-figure img"), "graph must be visible before answering"
    assert_equal %w[2 2 2 1 0],
                 form.css(".quiz-feedback[hidden] table.quiz-solution-table tbody tr")
                     .map { |row| row.css("td").last.text }
  end

  def test_quiz_figures_have_responsive_unframed_image_styles
    css = File.read(File.expand_path("../assets/css/final-quiz.css", __dir__))
    rule = css[/\.final-quiz \.quiz-figure img\s*\{([^}]*)\}/m, 1]
    refute_nil rule, "missing quiz figure image rule"
    assert_match(/max-width:\s*100%/, rule)
    assert_match(/height:\s*auto/, rule)
    assert_match(/border-radius:\s*0/, rule)
    assert_match(/box-shadow:\s*none/, rule)
  end

  def test_set_two_dfs_and_directed_tour_inputs
    page = self.class.site.pages.find { |p| p.url == "/study/algorithms/final-quiz-2/" }
    questions = rendered_questions(page)
    forms = Nokogiri::HTML(page.output).css("form.quiz-item")
    dfs = questions.each_index.select { |i| questions[i]["topic"] == "DFS 위상 정렬" }
    assert_equal 2, dfs.size
    dfs.each { |i| assert forms[i].at_css("fieldset figure.quiz-figure img"), questions[i]["prompt"] }

    i = questions.index { |q| q["topic"] == "TSP 완전탐색" && q.key?("answer") }
    refute_nil i
    src = forms[i].at_css("fieldset figure.quiz-figure img")&.attr("src")
    refute_nil src, "Show the directed city costs before the answer field"
    svg = Nokogiri::XML(File.read(File.expand_path("..#{src}", __dir__))) { |config| config.strict.nonet }
    svg.remove_namespaces!
    costs = svg.xpath("//g[path and text]").to_h { |edge| [edge["id"], Integer(edge.at_xpath("text").text)] }
    assert_equal({ "A-B" => 1, "B-A" => 2, "A-C" => 3, "C-A" => 9, "B-C" => 2, "C-B" => 1 }, costs)
    tours = %w[B C].permutation.map { |order| (["A"] + order + ["A"]).each_cons(2).sum { |pair| costs.fetch(pair.join("-")) } }
    assert_equal tours.min, questions[i].fetch("answer")
  end

  def test_explicit_graph_edge_lists_are_not_left_as_prose_only
    # Catch concrete inputs such as "A→C, B→C" or "AB=2, BC=3".
    # A definition or a general complexity question doesn't need an illustration.
    self.class.site.pages.select { |p| QUIZ_ROUTES.first(2).include?(p.url) }.each do |page|
      rendered_questions(page).each do |q|
        next unless q.fetch("prompt").scan(/\b[A-Z][A-Z]=|[A-Z]\s*[→–-]\s*[A-Z]/).size >= 2
        assert q.dig("input_figure", "src"), "Missing input graph: #{page.url} #{q.fetch('prompt')}"
      end
    end
  end

  private

  def rendered_questions(page)
    page.data.fetch("quiz_questions").group_by { |question| question.fetch("topic") }.values.flatten
  end

  def assert_valid_rendered_figure(data, rendered, label)
    src = data.fetch("src")
    alt = data.fetch("alt").strip
    caption = data.fetch("caption").strip
    assert_match(%r{\A/assets/}, src, "#{label}: image must use a local asset")
    assert File.file?(File.expand_path("..#{src}", __dir__)), "#{label}: missing #{src}"
    assert_operator alt.length, :>=, 20, "#{label}: alt text is too short"
    refute_empty caption, "#{label}: caption is required"
    refute_nil rendered, "#{label}: figure did not render"
    image = rendered.at_css("img")
    refute_nil image, "#{label}: image did not render"
    assert_equal src, image["src"]
    assert_equal alt, image["alt"]
    assert_equal caption, rendered.at_css("figcaption")&.text
  end
end
