'use server';

import { getSupabaseServerClient } from '@/lib/supabase/server';

/** Matches your Supabase table name (schema: job_applications). */
const JOB_APPLICATIONS_TABLE = 'job_applications';

export type FormActionState = {
  ok: boolean;
  error?: string;
};

export async function submitContactQuery(
  _prev: FormActionState,
  formData: FormData
): Promise<FormActionState> {
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const subject = String(formData.get('subject') ?? '').trim();
  const message = String(formData.get('message') ?? '').trim();

  if (!name || !email || !subject || !message) {
    return { ok: false, error: 'Please fill in all fields.' };
  }

  try {
    const supabase = getSupabaseServerClient();
    const { error } = await supabase.from('contact_queries').insert({
      name,
      email,
      subject,
      message,
    });

    if (error) {
      console.error('[contact_queries]', error);
      return {
        ok: false,
        error: 'Could not send your message. Please try again later.',
      };
    }
    return { ok: true };
  } catch (e) {
    console.error(e);
    return {
      ok: false,
      error: 'Configuration error. Please contact us by email.',
    };
  }
}

export async function submitJobApplication(
  _prev: FormActionState,
  formData: FormData
): Promise<FormActionState> {
  const job_title = String(formData.get('job_title') ?? '').trim();
  const applicant_name = String(formData.get('applicant_name') ?? '').trim();
  const phone = String(formData.get('phone') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const qualification = String(formData.get('qualification') ?? '').trim();
  const place = String(formData.get('place') ?? '').trim();
  const skills = String(formData.get('skills') ?? '').trim();
  const resume_link = String(formData.get('resume_link') ?? '').trim();

  if (
    !job_title ||
    !applicant_name ||
    !phone ||
    !email ||
    !qualification ||
    !place ||
    !skills ||
    !resume_link
  ) {
    return { ok: false, error: 'Please fill in all fields.' };
  }

  try {
    new URL(resume_link);
  } catch {
    return { ok: false, error: 'Resume link must be a valid URL (e.g. Google Drive or portfolio).' };
  }

  try {
    const supabase = getSupabaseServerClient();
    const { error } = await supabase.from(JOB_APPLICATIONS_TABLE).insert({
      job_title,
      applicant_name,
      phone,
      email,
      qualification,
      place,
      skills,
      resume_link,
    });

    if (error) {
      console.error(`[${JOB_APPLICATIONS_TABLE}]`, error);
      return {
        ok: false,
        error: 'Could not submit your application. Please try again later.',
      };
    }
    return { ok: true };
  } catch (e) {
    console.error(e);
    return {
      ok: false,
      error: 'Configuration error. Please contact us by email.',
    };
  }
}
