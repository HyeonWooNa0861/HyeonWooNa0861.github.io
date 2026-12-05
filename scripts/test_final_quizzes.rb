# frozen_string_literal: true
require "minitest/autorun"
require "jekyll"
require "nokogiri"

class FinalQuizzesTest < Minitest::Test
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
    [%w[algorithms final-quiz], %w[algorithms final-quiz-2], %w[autonomous-driving final-quiz],
     %w[speech-and-audio-recognition final-quiz]].each do |course, slug|
      base = "/study/#{course}/"
      review = base + "final-review/"
      quiz = base + slug + "/"
      page = site.pages.find { |p| p.url == quiz }
      refute_nil page, quiz
      html = Nokogiri::HTML(page.output)
      assert html.at_css("a[href='#{review}']"), "quiz must link back to its review"
      assert_equal [review], notes.select { |d| d.output.include?("href=\"#{quiz}\"") }.map(&:url)
      catalog = Nokogiri::HTML(site.pages.find { |p| p.url == base }.output)
      assert catalog.at_css("[aria-labelledby='final-period'] [data-note-kind='review'] a[href='#{review}']")
      refute catalog.at_css("a[href='#{quiz}']")
      questions = page.data.fetch("quiz_questions")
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

  def test_second_algorithm_set_practises_the_same_topics_with_new_questions
    first, second = %w[final-quiz final-quiz-2].map do |slug|
      self.class.site.pages.find { |page| page.url == "/study/algorithms/#{slug}/" }.data.fetch("quiz_questions")
    end
    assert_equal first.map { |q| q.fetch("topic") }.uniq.sort, second.map { |q| q.fetch("topic") }.uniq.sort
    assert_empty first.map { |q| q.fetch("prompt").strip } & second.map { |q| q.fetch("prompt").strip }
    assert second.any? { |q| q.key?("answer") }, "Set 2 must include numeric responses as well"
  end
end
