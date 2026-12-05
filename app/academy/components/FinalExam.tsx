"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Quiz, { type QuizResult } from "./Quiz";
import { completeFinalExam } from "../lib/progressStore";
import { BALL_PYTHON_PASSING_SCORE } from "../data/ball-python/assessment";
import { supabase } from "@/app/lib/database/supabase";
import { saveFinalExam } from "@/app/lib/services/finalExamService";
import type { QuizQuestion } from "../types/course";

interface FinalExamProps {
  courseSlug: string;
  courseTitle: string;
  questions: QuizQuestion[];
}

export default function FinalExam({ courseSlug, courseTitle, questions }: FinalExamProps) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [failedSave, setFailedSave] = useState<QuizResult | null>(null);

  async function handleComplete(result: QuizResult) {
    setPending(true);
    setFailedSave(null);

    try {
      completeFinalExam(courseSlug, result.score, result.percentage, result.passed);
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) throw error;

      if (session) {
        await saveFinalExam({
          userId: session.user.id,
          courseSlug,
          score: result.score,
          percentage: result.percentage,
          passed: result.passed,
        });
      }

      if (result.passed) router.push(`/academy/${courseSlug}/certificate`);
    } catch (error) {
      console.error("Unable to save Academy exam", error);
      setFailedSave(result);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <Quiz
        title={`${courseTitle} Certification Exam`}
        questions={questions}
        passingScore={BALL_PYTHON_PASSING_SCORE}
        onComplete={handleComplete}
        busy={pending || !!failedSave}
      />
      {pending && <p role="status" className="mt-4">Saving your exam result…</p>}
      {failedSave && (
        <div role="alert" className="mt-4">
          <p>We couldn’t finish saving your exam result. Retry the save to keep this attempt.</p>
          <button type="button" className="mt-3 rounded-lg border px-4 py-2"
            onClick={() => handleComplete(failedSave)}>
            Retry save
          </button>
        </div>
      )}
    </>
  );
}
