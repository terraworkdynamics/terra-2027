'use client';

import { FormEvent, useState } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

type ContactFormProps = {
  mode?: 'project' | 'demo';
  defaultProduct?: string;
};

const inputClass =
  'mt-2 w-full rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-[var(--ink)] placeholder:text-[#979ba3] focus:border-[var(--signal)] focus:outline-none focus:ring-2 focus:ring-[rgba(220,61,50,.12)]';

export default function ContactForm({ mode = 'project', defaultProduct = '' }: ContactFormProps) {
  const [ok, setOk] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);
  const [isPending, setIsPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsPending(true);
    setError(undefined);

    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const company = String(formData.get('company') ?? '').trim();
    const inquiry = String(formData.get('inquiry') ?? '').trim();
    const budget = String(formData.get('budget') ?? '').trim();
    const timeline = String(formData.get('timeline') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const website = String(formData.get('website') ?? '').trim();

    if (website) {
      setOk(true);
      setIsPending(false);
      return;
    }

    if (!name || !email || !company || !inquiry || !message) {
      setError('Please fill in all fields.');
      setIsPending(false);
      return;
    }

    try {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setError('Missing Supabase configuration. Please contact us by email.');
        return;
      }

      const { error: insertError } = await supabase.from('contact_queries').insert({
        name,
        email,
        subject: `${mode === 'demo' ? 'Product demo' : 'Project inquiry'}: ${inquiry}`,
        message: `Company: ${company}\nBudget: ${budget || 'Not specified'}\nTimeline: ${timeline || 'Not specified'}\n\n${message}`,
      });

      if (insertError) {
        console.error('[contact_queries]', insertError);
        setError('Could not send your message. Please try again later.');
        return;
      }

      setOk(true);
      form.reset();
    } catch (e) {
      console.error('[contact_form_submit]', e);
      setError('Configuration error. Please contact us by email.');
    } finally {
      setIsPending(false);
    }
  }

  if (ok) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center" role="status">
        <p className="text-xl font-semibold text-emerald-950">Thanks—your request is with our team.</p>
        <p className="mt-2 text-sm text-emerald-800">We usually reply within one business day with a clear next step.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-[var(--line)] bg-white p-6 shadow-[0_24px_70px_rgba(17,18,20,.07)] sm:p-8"
    >
      {error ? (
        <p className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {error}
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" id="name">
          <input id="name" name="name" type="text" required autoComplete="name" className={inputClass} placeholder="Your name" />
        </Field>
        <Field label="Work email" id="email">
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} placeholder="you@company.com" />
        </Field>
        <Field label="Company" id="company">
          <input id="company" name="company" type="text" required autoComplete="organization" className={inputClass} placeholder="Company or organization" />
        </Field>
        <Field label={mode === 'demo' ? 'Product' : 'What do you need?'} id="inquiry">
          <select id="inquiry" name="inquiry" required defaultValue={defaultProduct} className={inputClass}>
            <option value="">Select one</option>
            {mode === 'demo' ? (
              <>
                <option value="harvest-ai">HarvestAI</option>
                <option value="interview-ai">InterviewAI</option>
                <option value="clinic-ai">ClinicAI</option>
                <option value="news-ai">NewsAI</option>
              </>
            ) : (
              <>
                <option value="AI development">AI development</option>
                <option value="Custom software">Custom software</option>
                <option value="Website or web app">Website or web app</option>
                <option value="Mobile app">Mobile app</option>
                <option value="Data, cloud, or growth">Data, cloud, or growth</option>
                <option value="Not sure yet">Not sure yet</option>
              </>
            )}
          </select>
        </Field>
        <Field label="Indicative budget" id="budget">
          <select id="budget" name="budget" className={inputClass} defaultValue="">
            <option value="">Prefer not to say</option>
            <option value="Under ₹2 lakh">Under ₹2 lakh</option>
            <option value="₹2–5 lakh">₹2–5 lakh</option>
            <option value="₹5–15 lakh">₹5–15 lakh</option>
            <option value="₹15 lakh+">₹15 lakh+</option>
          </select>
        </Field>
        <Field label="Target timeline" id="timeline">
          <select id="timeline" name="timeline" className={inputClass} defaultValue="">
            <option value="">Not fixed</option>
            <option value="Within 1 month">Within 1 month</option>
            <option value="1–3 months">1–3 months</option>
            <option value="3–6 months">3–6 months</option>
            <option value="Exploring">Exploring</option>
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="block text-sm font-semibold text-[var(--ink)]">
          {mode === 'demo' ? 'What would you like to evaluate?' : 'Tell us about the workflow or opportunity'}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={`${inputClass} resize-y`}
          placeholder={mode === 'demo' ? 'Your use case, team, and questions...' : 'Current process, users, problem, and desired outcome...'}
        />
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="mt-5 flex items-start gap-3 text-xs leading-5 text-[var(--muted)]">
        <input type="checkbox" name="consent" required className="mt-1 accent-[var(--signal)]" />
        <span>
          I agree that TerraDigitalize Dynamics may use this information to respond to my request. See the{' '}
          <a href="/privacy/" className="font-semibold text-[var(--ink)] underline">privacy policy</a>.
        </span>
      </label>

      <button
        type="submit"
        disabled={isPending}
        className="btn-primary-brand mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? 'Sending…' : mode === 'demo' ? 'Request private demo' : 'Send project brief'}
      </button>
      <p className="mt-3 text-center text-xs text-[var(--muted)]">Typical response time: one business day.</p>
    </form>
  );
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-[var(--ink)]">{label}</label>
      {children}
    </div>
  );
}
