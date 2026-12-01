'use client';

import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

const inputClass =
  'mt-2 w-full rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-[var(--ink)] placeholder:text-[#979ba3] focus:border-[var(--signal)] focus:outline-none focus:ring-2 focus:ring-[rgba(220,61,50,.12)]';

export default function JobApplicationForm() {
  const [ok, setOk] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);
  const [isPending, setIsPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);
    setError(undefined);

    const formData = new FormData(event.currentTarget);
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
      setError('Please fill in all fields.');
      setIsPending(false);
      return;
    }

    try {
      new URL(resume_link);
    } catch {
      setError('Resume link must be a valid URL (e.g. Google Drive or portfolio).');
      setIsPending(false);
      return;
    }

    try {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setError('Configuration error. Please contact us by email.');
        return;
      }
      const { error: insertError } = await supabase.from('job_applications').insert({
        job_title,
        applicant_name,
        phone,
        email,
        qualification,
        place,
        skills,
        resume_link,
      });

      if (insertError) {
        console.error('[job_applications]', insertError);
        setError('Could not submit your application. Please try again later.');
        return;
      }

      setOk(true);
      event.currentTarget.reset();
    } catch (e) {
      console.error(e);
      setError('Configuration error. Please contact us by email.');
    } finally {
      setIsPending(false);
    }
  }

  if (ok) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center"
      >
        <p className="text-lg font-semibold text-emerald-950">
          Thank you for applying. Our team will review your application and get back to you.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={onSubmit}
      className="career-form space-y-6 rounded-2xl border border-[var(--line)] bg-white p-6 shadow-[0_24px_70px_rgba(17,18,20,.07)] sm:p-8"
    >
      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {error}
        </p>
      ) : null}
      <div>
        <label htmlFor="job_title" className="block text-sm font-medium text-[#94a3b8]">
          Role / position
        </label>
        <input
          id="job_title"
          name="job_title"
          type="text"
          required
          className={inputClass}
          placeholder="e.g. Full-stack developer"
        />
      </div>
      <div>
        <label htmlFor="applicant_name" className="block text-sm font-medium text-[#94a3b8]">
          Full name
        </label>
        <input
          id="applicant_name"
          name="applicant_name"
          type="text"
          required
          autoComplete="name"
          className={inputClass}
          placeholder="Your name"
        />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#94a3b8]">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="you@email.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-[#94a3b8]">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={inputClass}
            placeholder="+91 ..."
          />
        </div>
      </div>
      <div>
        <label htmlFor="place" className="block text-sm font-medium text-[#94a3b8]">
          Location
        </label>
        <input
          id="place"
          name="place"
          type="text"
          required
          className={inputClass}
          placeholder="City, country"
        />
      </div>
      <div>
        <label htmlFor="qualification" className="block text-sm font-medium text-[#94a3b8]">
          Qualification
        </label>
        <textarea
          id="qualification"
          name="qualification"
          rows={3}
          required
          className={`${inputClass} resize-none`}
          placeholder="Degrees, certifications, years of experience..."
        />
      </div>
      <div>
        <label htmlFor="skills" className="block text-sm font-medium text-[#94a3b8]">
          Skills
        </label>
        <textarea
          id="skills"
          name="skills"
          rows={3}
          required
          className={`${inputClass} resize-none`}
          placeholder="Languages, frameworks, tools..."
        />
      </div>
      <div>
        <label htmlFor="resume_link" className="block text-sm font-medium text-[#94a3b8]">
          Resume link
        </label>
        <input
          id="resume_link"
          name="resume_link"
          type="url"
          required
          className={inputClass}
          placeholder="https://..."
        />
        <p className="mt-1 text-xs text-zinc-500">Link to your CV (Google Drive, Dropbox, or personal site).</p>
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="btn-primary-brand w-full disabled:opacity-70"
      >
        {isPending ? 'Submitting...' : 'Submit application'}
      </button>
    </motion.form>
  );
}
