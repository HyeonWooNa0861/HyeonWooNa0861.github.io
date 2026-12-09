#!/usr/bin/env ruby
# frozen_string_literal: true

require "nokogiri"
require "pathname"

site = Pathname(ARGV.fetch(0))
courses = {
  "algorithms" => ["algo", (12..20).to_a],
  "autonomous-driving" => ["adc", (12..21).to_a],
  "speech-and-audio-recognition" => ["sar", %w[6 7 8-1 8-2 9-1 9-2 9-lab 10 11-1 11-2]]
}
courses.each do |course, (prefix, lectures)|
  doc = Nokogiri::HTML(site.join("study", course, "final-review/index.html").read)
  graph = doc.at_css("nav.review-paths") or abort "#{course}: no lecture graph"
  targets = graph.css("a[href]").map { |a| a["href"] }.uniq
  expected = lectures.map { |lecture| "##{prefix}-lec-#{lecture}" }
  abort "#{course}: missing or unexpected lecture destinations" unless targets.sort == expected.sort
  targets.each do |target|
    headings = doc.css(target)
    unless headings.size == 1 && headings.first.name.match?(/\Ah[2-6]\z/) && headings.first.ancestors("details").empty?
      abort "#{course}: #{target} must lead to one visible lecture heading"
    end
  end
  content = doc.at_css(".page-content") or abort "#{course}: missing article"
  content.css("pre, code, script, style").remove
  if (raw = content.text.match(/(?<![\\$])\$(?!\$)(?:[A-Za-z]|\\)[^\n$]{0,100}?(?<!\$)\$(?!\$)/))
    abort "#{course}: unrendered inline formula #{raw[0]}"
  end
  puts "PASS: #{course}: #{targets.size} linked lecture headings; no raw inline math"
end

note = "study/autonomous-driving/lecture-15-prediction-02/"
review = Nokogiri::HTML(site.join("study/autonomous-driving/final-review/index.html").read)
abort "missing Lecture 15 note or route" unless review.at_css("a[href='/#{note}']") && site.join(note, "index.html").file?
