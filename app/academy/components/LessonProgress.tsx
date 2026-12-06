"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import Quiz, { type QuizResult } from "./Quiz";
import LessonComplete from "./LessonComplete";
import { BALL_PYTHON_PASSING_SCORE } from "../data/ball-python/assessment";

import {
  completeLesson,
  isLessonComplete,
} from "../lib/progressStore";

import { getLessonProgress, saveLessonProgress } from "@/app/lib/services/progressService";
import { supabase } from "@/app/lib/database/supabase";

import type { Course, LessonExtended } from "../types/course";

type LessonProgressProps = {
  course: Course;
  lesson: LessonExtended;
  readingHref?: string;
};

function subscribeToProgress(refresh: () => void) {
  window.addEventListener("storage", refresh);
  return () => window.removeEventListener("storage", refresh);
}

export default function LessonProgress({
  course,
  lesson,
  readingHref,
}: LessonProgressProps) {
  const progressKey = `${course.slug}:${lesson.number}`;
  const [completedOnAccount, setCompletedOnAccount] = useState<string>();
  const completedLocally = useSyncExternalStore(
    subscribeToProgress,
    () => isLessonComplete(course.slug, lesson.number),
    () => false,
  );

  useEffect(() => {
    let active = true;

    async function checkAccountProgress() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      const lessons = await getLessonProgress(session.user.id, course.slug);
      if (active && lessons.some((record) => record.lesson_number === lesson.number && record.completed)) {
        setCompletedOnAccount(progressKey);
      }
    }
    if (!completedLocally) {
      void checkAccountProgress().catch((error) => console.error("Unable to load lesson progress", error));
    }
    return () => { active = false; };
  }, [completedLocally, course.slug, lesson.number, progressKey]);

  async function handleQuizComplete(result: QuizResult) {
    if (!result.passed) return;
    completeLesson(
      course.slug,
      lesson.number,
      result.score,
      result.percentage
    );

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      await saveLessonProgress({
        userId: user.id,
        courseSlug: course.slug,
        lessonNumber: lesson.number,
        score: result.score,
        percentage: result.percentage,
      });

    } catch (error) {
      console.error("Unable to sync lesson progress", error);
    }

  }

  return (
    <>
      {lesson.quizQuestions &&
        lesson.quizQuestions.length > 0 && (
          <Quiz
            key={lesson.number}
            questions={lesson.quizQuestions}
            readingHref={readingHref}
            passingScore={course.slug === "ball-python" ? BALL_PYTHON_PASSING_SCORE : undefined}
            onComplete={handleQuizComplete}
          />
        )}

      <LessonComplete completed={completedLocally || completedOnAccount === progressKey} />
    </>
  );
}