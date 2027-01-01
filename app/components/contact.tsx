'use client';
import { useEffect, useRef, useState } from 'react';

const CONTACT_EMAIL = 'michelangelo.granato.1@gmail.com';

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-current">
    <path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98ZM3 9h4v12H3zM9 9h3.83v1.64h.05c.53-1.01 1.84-2.08 3.78-2.08 4.04 0 4.79 2.66 4.79 6.12V21h-4v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95V21H9z" />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-current">
    <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.87 10.92c.58.1.79-.25.79-.56v-2.15c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.69.08-.69 1.15.08 1.76 1.18 1.76 1.18 1.02 1.74 2.67 1.24 3.32.95.1-.74.4-1.24.72-1.53-2.55-.29-5.23-1.27-5.23-5.68 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.07 0 0 .97-.31 3.18 1.18A10.99 10.99 0 0 1 12 6.07c.98 0 1.97.13 2.9.39 2.21-1.49 3.18-1.18 3.18-1.18.62 1.6.23 2.78.11 3.07.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8">
    <path d="M3.75 6.75h16.5a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5H3.75a1.5 1.5 0 0 1-1.5-1.5v-7.5a1.5 1.5 0 0 1 1.5-1.5Z" />
    <path d="m3 7.5 9 6 9-6" />
  </svg>
);

const socialLinks = [
  {
    name: 'LinkedIn',
    label: 'Connect with me',
    href: 'https://www.linkedin.com/in/michelangelo-granato/',
    Icon: LinkedInIcon,
  },
  {
    name: 'GitHub',
    label: 'Check out my code',
    href: 'https://github.com/michelangelo-granato',
    Icon: GitHubIcon,
  },
  {
    name: 'Email',
    label: 'Shoot me a message',
    href: `mailto:${CONTACT_EMAIL}`,
    Icon: MailIcon,
  },
];

const contactDetails = [
  {
    label: 'Email',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    label: 'Phone',
    value: '+1 (647) 390-6776',
    href: 'tel:+16473906776',
  },
  {
    label: 'Location',
    value: 'Toronto, Ontario, Canada',
  },
];

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const manualCopyRef = useRef<HTMLTextAreaElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Text typed before React took over never fired onChange. Pick it up from the
  // form, or the next render would clear the fields and the email would be empty.
  useEffect(() => {
    if (!formRef.current) return;
    const typed = new FormData(formRef.current);
    const read = (name: string) => String(typed.get(name) ?? '');
    setFormData({
      name: read('name'),
      email: read('email'),
      subject: read('subject'),
      message: read('message'),
    });
  }, []);

  // Built from the live fields, so edits made after submitting are copied too.
  const subjectLine = formData.subject.trim() || `Portfolio inquiry from ${formData.name}`;
  const bodyText = [
    `Name: ${formData.name}`,
    `Email: ${formData.email}`,
    `Subject: ${subjectLine}`,
    '',
    formData.message,
  ].join('\n');
  const fullMessage = `To: ${CONTACT_EMAIL}\nSubject: ${subjectLine}\n\n${bodyText}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    globalThis.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`;

    // A mailto: does nothing at all when no mail client is registered, which is
    // common on webmail. Always surface the message so it is never just lost.
    setSubmitted(true);
    setCopied(false);
    setCopyFailed(false);
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(fullMessage);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopied(false);
      setCopyFailed(true);
      // Wait for the textarea to render, then select it so it can be copied by hand.
      setTimeout(() => {
        manualCopyRef.current?.focus();
        manualCopyRef.current?.select();
      }, 0);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // "Copied ✓" would otherwise describe an older version of the message.
    setCopied(false);
  };

  return (
    <section className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="pop-card p-6 md:p-10">
        <div className="flex items-center justify-between gap-4">
          <h2 className="display-xl text-4xl text-[var(--ink-strong)] md:text-5xl">Write me a note</h2>
          <span className="sticker hidden sm:inline-flex" style={{ '--pop': 'var(--pop-sky)', '--tilt': '4deg' } as React.CSSProperties}>
            ✉ mailto
          </span>
        </div>

        {/* The action is only used until React takes over (or with JavaScript off).
            Posting to a mailto: opens the email app with the fields filled in, and
            keeps them out of the page URL. */}
        <form
          ref={formRef}
          action={`mailto:${CONTACT_EMAIL}`}
          method="post"
          encType="text/plain"
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="label mb-2.5 block">
                Your name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Priya Raman"
                className="field"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="label mb-2.5 block">
                Your email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="field"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="label mb-2.5 block">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What are we talking about?"
              className="field"
              required
            />
          </div>

          <div>
            <label htmlFor="message" className="label mb-2.5 block">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={6}
              placeholder="Project scope, timeline, or whatever context will help."
              className="field resize-y"
              required
            />
          </div>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-5 text-[var(--ink-soft)]">Opens your email app with the message filled in.</p>
            <button type="submit" className="btn-pop justify-center !px-6 !py-3.5" style={{ '--pop': 'var(--pop-tomato)' } as React.CSSProperties}>
              Send message →
            </button>
          </div>

          {submitted && (
            <div
              role="status"
              className="rounded-[18px] border-2 border-[var(--outline)] p-4"
              style={{ background: 'var(--pop-sun)', color: 'var(--on-pop)' }}
            >
              <p className="text-sm font-medium leading-6">
                Your email app should have opened. If nothing happened, copy the message and send it to{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
              <button type="button" onClick={copyMessage} className="btn-pop is-plain is-small mt-3">
                {copied ? 'Copied ✓' : 'Copy message'}
              </button>
              {copyFailed && (
                <div className="mt-3">
                  <p className="text-sm font-medium leading-6">
                    Couldn&apos;t copy automatically. Select the text below and copy it.
                  </p>
                  <label htmlFor="manual-copy" className="sr-only">
                    Message to copy
                  </label>
                  <textarea
                    id="manual-copy"
                    ref={manualCopyRef}
                    readOnly
                    value={fullMessage}
                    rows={8}
                    onFocus={(e) => e.currentTarget.select()}
                    className="field mt-2 w-full resize-y text-sm"
                  />
                </div>
              )}
            </div>
          )}
        </form>
      </div>

      <aside className="flex flex-col gap-5">
        <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
          {socialLinks.map(({ name, label, href, Icon }, index) => (
            <a
              key={name}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              data-pop
              className="pop-card group flex items-center gap-4 p-4"
              style={{ '--pop': ['var(--pop-sky)', 'var(--pop-lilac)', 'var(--pop-mint)'][index % 3] } as React.CSSProperties}
            >
              <span className="icon-bubble h-12 w-12">
                <Icon />
              </span>
              <span>
                <span className="font-display block text-xl font-bold leading-tight">{name}</span>
                <span className="block text-sm font-medium opacity-80">{label}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="pop-card p-6">
          <p className="label mb-5">contact info</p>
          <dl className="space-y-4">
            {contactDetails.map(({ label, value, href }) => (
              <div key={label} className="border-b-2 border-dashed border-[var(--line)] pb-4 last:border-b-0 last:pb-0">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)]">{label}</dt>
                <dd className="mt-1.5">
                  {href ? (
                    <a href={href} className="text-[15px] font-semibold text-[var(--ink-strong)] [overflow-wrap:anywhere] underline-offset-4 hover:underline">
                      {value}
                    </a>
                  ) : (
                    <span className="text-[15px] font-semibold text-[var(--ink-strong)]">{value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </aside>
    </section>
  );
};

export default Contact;