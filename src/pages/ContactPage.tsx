import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { EditorialLink, HeaderBand, StudioButton } from '../components/ui/Buttons';
import { STUDIO_INFO } from '../data/studioContent';

interface FormErrors {
  name?: string;
  email?: string;
  need?: string;
  message?: string;
  submit?: string;
}

const NEED_OPTIONS = [
  'Website',
  'App',
  'Brand or graphic design',
  'Photography',
  'Other',
];

function sanitizeClientInput(value: string, maxLength: number): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [need, setNeed] = useState('');
  const [message, setMessage] = useState('');
  const [spamTrap, setSpamTrap] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (cleanName: string, cleanEmail: string, cleanNeed: string, cleanMessage: string): FormErrors => {
    const next: FormErrors = {};
    if (!cleanName) {
      next.name = '! Please add your name so I know who is writing.';
    }
    if (!cleanEmail || !/^[^\s@<>]{1,64}@[^\s@<>]{1,255}\.[^\s@<>]{2,}$/.test(cleanEmail)) {
      next.email = '! Please add your email so I can reply.';
    }
    if (!NEED_OPTIONS.includes(cleanNeed)) {
      next.need = '! Please choose what you need.';
    }
    if (cleanMessage.length < 20) {
      next.message = '! Please write at least 20 characters about your project.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (spamTrap.trim().length > 0) {
      setSubmitted(true);
      return;
    }

    const cleanName = sanitizeClientInput(name, 120);
    const cleanEmail = sanitizeClientInput(email, 254);
    const cleanNeed = sanitizeClientInput(need, 60);
    const cleanMessage = sanitizeClientInput(message, 4000);

    const nextErrors = validate(cleanName, cleanEmail, cleanNeed, cleanMessage);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'fetch',
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          need: cleanNeed,
          message: cleanMessage,
          companyRef: spamTrap,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        clientDeliveryRequired?: boolean;
        formToken?: string;
      } | null;

      if (!response.ok) {
        const serverMessage =
          typeof data?.error === 'string' && data.error.trim()
            ? data.error
            : '! Could not send your message right now. Please try again shortly.';
        setErrors({ submit: serverMessage });
        return;
      }

      if (data?.clientDeliveryRequired && data.formToken) {
        const w3fResponse = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: data.formToken,
            name: cleanName,
            email: cleanEmail,
            subject: `Junainah Studio Inquiry: ${cleanNeed}`,
            message: `Need: ${cleanNeed}\n\n${cleanMessage}`,
          }),
        });

        const w3fData = (await w3fResponse.json().catch(() => null)) as {
          success?: boolean;
          message?: string;
        } | null;

        if (!w3fResponse.ok || w3fData?.success !== true) {
          setErrors({
            submit: `! Could not deliver your message right now. Please email ${STUDIO_INFO.email} directly.`,
          });
          return;
        }
      }

      setSubmitted(true);
    } catch {
      setErrors({
        submit: `! Network error while sending. You can email ${STUDIO_INFO.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div>
      <HeaderBand
        plaque="CONTACT"
        title="Start a project"
        subtitle="Tell me what you need. I reply within two working days."
        stripeColor="#8AA08B"
      />

      <section className="bg-[#F6F1E7] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Form or Thank-you message */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                className="bg-[#EDE6D8] rounded-[12px] p-8 md:p-10 studio-shadow border border-[#8B8F87]/25"
              >
                <p className="type-label text-[#4A6652] mb-3">Message received</p>
                <h2 className="type-h2 text-[#1E2A24]">
                  Thank you. I will reply within two working days.
                </h2>
                <p className="type-body text-[#5A5E57] mt-4">
                  Your note has been logged for {STUDIO_INFO.founder} at{' '}
                  <span className="text-[#1E2A24]">{STUDIO_INFO.email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setNeed('');
                    setMessage('');
                    setErrors({});
                  }}
                  className="mt-6 type-small text-[#4A6652] underline underline-offset-4 decoration-[#B89B5E] cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Hidden spam trap field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="studio-company-ref">Leave this empty</label>
                  <input
                    id="studio-company-ref"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={spamTrap}
                    onChange={(e) => setSpamTrap(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="contact-name" className="block type-small font-medium text-[#1E2A24] mb-2">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={120}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    className="w-full h-12 px-4 rounded-[8px] bg-[#EDE6D8] border border-[#5A5E57] text-[#1E2A24] text-[16px] placeholder:text-[#5A5E57]/70"
                  />
                  {errors.name && (
                    <p className="type-small text-[#7D6226] mt-2" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block type-small font-medium text-[#1E2A24] mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className="w-full h-12 px-4 rounded-[8px] bg-[#EDE6D8] border border-[#5A5E57] text-[#1E2A24] text-[16px] placeholder:text-[#5A5E57]/70"
                  />
                  {errors.email && (
                    <p className="type-small text-[#7D6226] mt-2" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-need" className="block type-small font-medium text-[#1E2A24] mb-2">
                    What do you need?
                  </label>
                  <select
                    id="contact-need"
                    required
                    value={need}
                    onChange={(e) => {
                      setNeed(e.target.value);
                      if (errors.need) setErrors((prev) => ({ ...prev, need: undefined }));
                    }}
                    className="w-full h-12 px-4 rounded-[8px] bg-[#EDE6D8] border border-[#5A5E57] text-[#1E2A24] text-[16px]"
                  >
                    <option value="">Choose one</option>
                    {NEED_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.need && (
                    <p className="type-small text-[#7D6226] mt-2" role="alert">
                      {errors.need}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block type-small font-medium text-[#1E2A24] mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    maxLength={4000}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Tell me a little about what you are building."
                    className="w-full p-4 rounded-[8px] bg-[#EDE6D8] border border-[#5A5E57] text-[#1E2A24] text-[16px] placeholder:text-[#5A5E57]/70"
                  />
                  <p className="type-small text-[#5A5E57] mt-1.5">
                    Share your goal, any deadline, and any reference links.
                  </p>
                  {errors.message && (
                    <p className="type-small text-[#7D6226] mt-2" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                {errors.submit && (
                  <p className="type-small text-[#7D6226]" role="alert">
                    {errors.submit}
                  </p>
                )}

                <StudioButton type="submit" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send project note'}
                </StudioButton>
              </form>
            )}
          </div>

          {/* Right: Direct contact */}
          <aside className="lg:col-span-5">
            <div className="bg-[#EDE6D8] rounded-[12px] p-6 md:p-8 border border-[#8B8F87]/25 space-y-6">
              <div>
                <p className="type-label text-[#4A6652] mb-2">Direct email</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="font-serif font-medium text-[22px] text-[#1E2A24] underline underline-offset-4 decoration-[#B89B5E] break-all"
                  >
                    {STUDIO_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#8B8F87] text-[13px] text-[#1E2A24] hover:bg-[#F6F1E7] transition-colors cursor-pointer"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#4A6652]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-[#8B8F87]/30 space-y-3">
                <p className="type-label text-[#5A5E57]">Studio links</p>
                <div className="flex flex-col gap-3">
                  <EditorialLink
                    href={STUDIO_INFO.threadsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Threads ({STUDIO_INFO.threadsHandle})
                  </EditorialLink>
                  <EditorialLink
                    href={STUDIO_INFO.gumroadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Gumroad Digital Shop
                  </EditorialLink>
                </div>
              </div>

              <p className="type-small text-[#5A5E57] pt-5 border-t border-[#8B8F87]/30">
                Based in Dhaka, working calmly with clients and creators anywhere.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
