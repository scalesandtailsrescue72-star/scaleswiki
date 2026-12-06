"use client";

import { useState } from "react";
import Link from "next/link";
import { createQuizAttempt, gradeQuiz } from "../lib/quizAttempt";
import type { QuizQuestion } from "../types/course";

export type QuizResult = ReturnType<typeof gradeQuiz>;

type QuizProps = {
  title?: string;
  questions: QuizQuestion[];
  passingScore?: number;
  readingHref?: string;
  busy?: boolean;
  onComplete?: (result: QuizResult) => void;
};

export default function Quiz({
  title = "Knowledge Check",
  questions,
  passingScore = 85,
  readingHref,
  busy = false,
  onComplete,
}: QuizProps) {
  const [attempt, setAttempt] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);
  const answered = answers.filter((answer) => answer >= 0).length;

  function startAttempt() {
    setAttempt(createQuizAttempt(questions));
    setAnswers(questions.map(() => -1));
    setResult(null);
  }

  function submit() {
    if (result || attempt.length === 0 || answered !== attempt.length) return;
    const graded = gradeQuiz(attempt, answers, passingScore);
    setResult(graded);
    onComplete?.(graded);
  }

  return (
    <section id={readingHref ? "knowledge-check" : undefined} tabIndex={readingHref ? -1 : undefined} className="mt-12 scroll-mt-24">
      <h2 className="text-3xl font-bold text-green-300">{title}</h2>
      <p className="mt-2 text-gray-300">
        Answer all {questions.length} questions. A score of {passingScore}% is required to pass.
      </p>

      {readingHref && (
        <a href={readingHref} className="mt-3 inline-block text-green-300 underline">
          Review chapter reading
        </a>
      )}

      {attempt.length === 0 ? (
        <button type="button" onClick={startAttempt} disabled={!questions.length}
          className="mt-6 rounded-xl bg-green-600 px-6 py-3 font-semibold hover:bg-green-500">
          Start {title === "Knowledge Check" ? "knowledge check" : "exam"}
        </button>
      ) : (
        <>
          <p className="my-6 text-sm text-gray-300">{answered} of {attempt.length} answered</p>
          <div className="space-y-8">
            {attempt.map((question, questionIndex) => (
              <fieldset key={question.id ?? questionIndex}
                className="min-w-0 rounded-xl border border-green-900/50 bg-[#0C1812] p-4 sm:p-6">
                <legend className="px-2 font-semibold text-green-300">
                  {questionIndex + 1}. {question.question}
                </legend>
                <div className="space-y-3">
                  {question.options.map((option, optionIndex) => {
                    const selected = answers[questionIndex] === optionIndex;
                    const correct = question.answer === optionIndex;
                    return (
                      <label key={optionIndex} className={`flex items-start gap-3 rounded-lg border p-4 ${
                        result && correct ? "border-green-500 bg-green-950"
                          : result && selected ? "border-red-500 bg-red-950"
                          : "border-gray-700"
                      }`}>
                        <input type="radio" name={`answer-${questionIndex}`} className="mt-1"
                          checked={selected} disabled={!!result}
                          onChange={() => setAnswers((previous) => previous.map((answer, index) =>
                            index === questionIndex ? optionIndex : answer
                          ))}
                        />
                        <span>{option}{result && correct && " (correct answer)"}</span>
                      </label>
                    );
                  })}
                </div>
                {result && question.explanation && (
                  <p className="mt-4 text-gray-200">{question.explanation}</p>
                )}
                {result && question.references?.[0] && (
                  <Link href={question.references[0]} className="mt-3 inline-block text-green-300 underline">
                    Review the guide chapter
                  </Link>
                )}
              </fieldset>
            ))}
          </div>

          {result ? (
            <div className="mt-8 rounded-xl border border-green-900 bg-[#0C1812] p-6">
              <p role="status" className="text-xl font-semibold">
                {result.passed ? "Passed" : "Keep studying"} · {result.score} of {result.total} correct ({result.percentage}%)
              </p>
              <button type="button" onClick={startAttempt} disabled={busy}
                className="mt-5 rounded-xl border border-green-700 px-6 py-3 hover:bg-green-900">
                Try again
              </button>
            </div>
          ) : (
            <button type="button" onClick={submit} disabled={answered !== attempt.length}
              className="mt-8 rounded-xl bg-green-600 px-6 py-3 font-semibold hover:bg-green-500 disabled:bg-gray-700">
              Submit answers
            </button>
          )}
        </>
      )}
    </section>
  );
}
