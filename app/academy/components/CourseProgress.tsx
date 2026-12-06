"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { ProgressBar } from "./ProgressBar";
import { getCourseProgress, hasCertificate } from "../lib/progressStore";
import { supabase } from "@/app/lib/database/supabase";
import { getLessonProgress } from "@/app/lib/services/progressService";

type CourseProgressProps = {
  courseId: string;
  total: number;
};

export function CourseProgress({ courseId, total }: CourseProgressProps) {
  const [completed, setCompleted] = useState(0);
  const [earnedCertificate, setEarnedCertificate] = useState(false);

  useEffect(() => {
    let active = true;
    let accountLessons = new Set<number>();
    let accountCertificate = false;
    let signedIn = false;

    function refresh() {
      if (!active) return;

      const localLessons = getCourseProgress(courseId).lessons;
      let count = 0;
      for (let number = 1; number <= total; number++) {
        if (localLessons[number]?.completed || accountLessons.has(number)) count++;
      }
      setCompleted(count);
      setEarnedCertificate(accountCertificate || (!signedIn && hasCertificate(courseId)));
    }

    async function loadAccountProgress() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      signedIn = true;
      refresh();

      const userId = session.user.id;
      const [lessons, certificate] = await Promise.all([
        getLessonProgress(userId, courseId),
        supabase.from("certificates").select("id")
          .eq("user_id", userId).eq("course_slug", courseId).maybeSingle(),
      ]);
      accountLessons = new Set(lessons.filter((lesson) => lesson.completed).map((lesson) => lesson.lesson_number));
      accountCertificate = !!certificate.data;
      refresh();
    }

    refresh();
    void loadAccountProgress().catch((error) => console.error("Unable to load Academy progress", error));
    window.addEventListener("storage", refresh);

    return () => {
      active = false;
      window.removeEventListener("storage", refresh);
    };
  }, [courseId, total]);

  return (
    <>
      <ProgressBar completed={completed} total={total} />

      {earnedCertificate && (
        <Link href={`/academy/${courseId}/certificate`} className="mt-4 inline-block text-green-300 underline">
          View Certificate
        </Link>
      )}

      {completed === total && total > 0 && (
        <section className="mt-8 rounded-xl border border-green-700 bg-green-950/30 p-6">
          <h2 className="text-2xl font-bold text-green-300">Course Lessons Complete</h2>
          <Link href={`/academy/${courseId}/final-exam`}
            className="mt-6 inline-block rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-500">
            {earnedCertificate ? "Retake Final Certification Exam" : "Begin Final Certification Exam"}
          </Link>
        </section>
      )}
    </>
  );
}
