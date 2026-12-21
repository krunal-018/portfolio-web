"use client"
import { useState, type FormEvent } from 'react';
import { Mail, Copy, Check } from 'lucide-react';

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-bold text-subtle hover:border-accent-blue hover:text-accent-blue transition-colors"
    >
      {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
    </button>
  );
}

/** Opens the visitor's email app with the message filled in. */
export function ContactForm({ email }: { email: string }) {
  const [draftOpened, setDraftOpened] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get('name') || '');
    const message = String(form.get('message') || '');
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  };

  const field = 'w-full px-4 py-3 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/60 focus:border-accent-blue transition-all text-base';

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="block text-xs font-bold uppercase tracking-widest text-subtle mb-2">Your name</span>
        <input name="name" required autoComplete="name" maxLength={100} className={field} />
      </label>
      <label className="block">
        <span className="block text-xs font-bold uppercase tracking-widest text-subtle mb-2">Message</span>
        <textarea name="message" required rows={5} maxLength={2000} className={`${field} resize-none`}></textarea>
      </label>
      <button
        type="submit"
        className="group w-full py-4 bg-foreground text-background rounded-lg font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-3"
      >
        <Mail size={14} aria-hidden="true" className="transition-transform group-hover:-rotate-12" /> Write email
      </button>
      <p className="text-xs text-subtle" aria-live="polite">
        {draftOpened
          ? `Your email app should now be open with this message. If nothing opened, email ${email} directly.`
          : 'Opens your email app with this message filled in.'}
      </p>
    </form>
  );
}
