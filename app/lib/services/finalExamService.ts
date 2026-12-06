import { supabase } from "@/app/lib/database/supabase";

type SaveFinalExamInput = {
  userId: string;
  courseSlug: string;
  score: number;
  percentage: number;
  passed: boolean;
};

export async function saveFinalExam({
  userId,
  courseSlug,
  score,
  percentage,
  passed,
}: SaveFinalExamInput) {
  const result = {
    user_id: userId,
    course_slug: courseSlug,
    score,
    percentage,
    passed,
  };
  const attempts = supabase.from("final_exam_results");

  if (!passed) {
    const { error: insertError } = await attempts.upsert(result, {
      onConflict: "user_id,course_slug",
      ignoreDuplicates: true,
    });
    if (insertError) throw insertError;
    // Refresh failed attempts without overwriting a prior pass, even across tabs.
    const { error } = await attempts
      .update({ score, percentage })
      .eq("user_id", userId)
      .eq("course_slug", courseSlug)
      .eq("passed", false);
    if (error) throw error;
    return;
  }

  const { data: exam, error: examError } = await attempts
    .upsert(result, { onConflict: "user_id,course_slug" })
    .select("id")
    .single();
  if (examError) throw examError;

  const certificates = supabase.from("certificates");
  const { data: existingCertificate, error: lookupError } = await certificates
    .select("id")
    .eq("user_id", userId)
    .eq("course_slug", courseSlug)
    .maybeSingle();

  if (lookupError) throw lookupError;
  if (existingCertificate) return;

  const { error: certificateError } = await certificates.insert({
    user_id: userId,
    course_slug: courseSlug,
    // The exam row ID keeps issuance idempotent under concurrent submissions.
    certificate_number: `${courseSlug.toUpperCase()}-${exam.id}`,
  });

  // A concurrent request may have issued the certificate after the lookup.
  if (certificateError?.code === "23505") {
    const { data } = await certificates.select("id")
      .eq("user_id", userId)
      .eq("course_slug", courseSlug)
      .maybeSingle();
    if (data) return;
  }
  if (certificateError) throw certificateError;
}
