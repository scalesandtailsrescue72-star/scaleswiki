import { supabase } from "@/app/lib/database/supabase";

export interface CourseProgress {
  completedLessons: number;
  totalLessons: number;
  percent: number;
  nextLesson: number | null;
  passedExam: boolean;
  earnedCertificate: boolean;
}

export async function getCourseProgress(
  userId: string,
  courseSlug: string,
  totalLessons: number
): Promise<CourseProgress> {
  const { data, error } = await supabase
    .from("lesson_progress")
    .select("lesson_number")
    .eq("user_id", userId)
    .eq("course_slug", courseSlug)
    .eq("completed", true);

  if (error) {
    throw error;
  }

  const completedLessons = new Set(
    (data ?? []).map((lesson) => lesson.lesson_number)
      .filter((number) => number >= 1 && number <= totalLessons)
  ).size;

  const completedNumbers = new Set(
    (data ?? []).map((lesson) => lesson.lesson_number)
  );

  let nextLesson: number | null = null;

  for (let lesson = 1; lesson <= totalLessons; lesson++) {
    if (!completedNumbers.has(lesson)) {
      nextLesson = lesson;
      break;
    }
  }

  const percent =
    totalLessons === 0
      ? 0
      : Math.round((completedLessons / totalLessons) * 100);

  const [{ data: exam, error: examError }, { data: certificate, error: certificateError }] = await Promise.all([
    supabase.from("final_exam_results").select("passed")
      .eq("user_id", userId).eq("course_slug", courseSlug).maybeSingle(),
    supabase.from("certificates").select("id")
      .eq("user_id", userId).eq("course_slug", courseSlug).maybeSingle(),
  ]);

  if (examError) console.error("Unable to load Academy exam status", examError);
  if (certificateError) console.error("Unable to load Academy certificate status", certificateError);

  return {
    completedLessons,
    totalLessons,
    percent,
    nextLesson,
    passedExam: !!exam?.passed || !!certificate,
    earnedCertificate: !!certificate,
  };
}