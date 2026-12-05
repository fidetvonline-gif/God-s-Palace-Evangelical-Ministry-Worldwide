import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Lock,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { churchConfig } from '@/src/data/churchConfig';
import {
  buildSubmissionEmailHref,
  buildSubmissionWhatsAppUrl,
  validateSubmission,
  type PrayerPrivacyPreference,
  type PreferredBranch,
  type SubmissionPayload,
  type SubmissionType,
} from '../utils/churchLogic';
import { safeReadJsonResponse } from '../utils/httpJson';

interface SubmissionFormProps {
  mode: SubmissionType;
  initialSubject?: string;
  defaultBranch?: PreferredBranch;
}

interface SubmissionReceipt {
  id: string;
  message: string;
  emailDelivered?: boolean;
  notificationEmail?: string;
  mailtoHref: string;
  whatsappHref: string;
}

export function SubmissionForm({
  mode,
  initialSubject = '',
  defaultBranch = 'nigeria',
}: SubmissionFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [preferredBranch, setPreferredBranch] = useState<PreferredBranch>(defaultBranch);
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState('');
  const [address, setAddress] = useState('');
  const [departmentInterest, setDepartmentInterest] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [prayerRequest, setPrayerRequest] = useState('');
  const [privacyPreference, setPrivacyPreference] =
    useState<PrayerPrivacyPreference>('prayer_team');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(''); // Hidden honeypot

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const receiptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialSubject) {
      setSubject(initialSubject);
    }
  }, [initialSubject]);

  useEffect(() => {
    if (receipt && receiptRef.current) {
      receiptRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [receipt]);

  const resetForm = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setVisitDate('');
    setPreferredBranch(defaultBranch);
    setSubject(initialSubject);
    setMessage('');
    setAddress('');
    setDepartmentInterest('');
    setContactInfo('');
    setPrayerRequest('');
    setPrivacyPreference('prayer_team');
    setConsent(false);
    setWebsite('');
    setErrors({});
    setSubmitError(null);
    setReceipt(null);
  };

  const buildPayload = (): Record<string, unknown> => {
    if (mode === 'visitor') {
      return {
        type: 'visitor',
        fullName,
        phone,
        email,
        visitDate,
        preferredBranch,
        message,
        consent,
        website,
      };
    }
    if (mode === 'prayer') {
      return {
        type: 'prayer',
        fullName,
        contactInfo,
        prayerRequest,
        privacyPreference,
        consent,
        website,
      };
    }
    if (mode === 'member') {
      return {
        type: 'member',
        fullName,
        phone,
        email,
        preferredBranch,
        address,
        departmentInterest,
        message,
        consent,
        website,
      };
    }
    return {
      type: 'contact',
      fullName,
      email,
      phone,
      preferredBranch,
      subject,
      message,
      website,
    };
  };

  const buildDraftPayload = (): SubmissionPayload => {
    if (mode === 'prayer') {
      return {
        type: 'prayer',
        fullName: fullName.trim() || undefined,
        contactInfo: contactInfo.trim() || undefined,
        prayerRequest: prayerRequest.trim() || 'Please stand with me in prayer.',
        privacyPreference,
        consent: true,
      };
    }
    if (mode === 'visitor') {
      return {
        type: 'visitor',
        fullName: fullName.trim() || 'Guest',
        phone: phone.trim() || 'Not provided',
        email: email.trim() || undefined,
        visitDate: visitDate || undefined,
        preferredBranch,
        message: message.trim() || undefined,
        consent: true,
      };
    }
    if (mode === 'member') {
      return {
        type: 'member',
        fullName: fullName.trim() || 'New Member',
        phone: phone.trim() || 'Not provided',
        email: email.trim() || 'Not provided',
        preferredBranch,
        address: address.trim() || undefined,
        departmentInterest: departmentInterest.trim() || undefined,
        message: message.trim() || undefined,
        consent: true,
      };
    }
    return {
      type: 'contact',
      fullName: fullName.trim() || 'Enquirer',
      email: email.trim() || 'Not provided',
      phone: phone.trim() || undefined,
      preferredBranch,
      subject: subject.trim() || 'Church Office Enquiry',
      message: message.trim() || 'Hello God’s Palace Evangelical Ministry Worldwide.',
    };
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    const rawPayload = buildPayload();
    const check = validateSubmission(rawPayload);

    if (!check.valid || !check.sanitized) {
      setErrors(check.errors);
      if (check.errors.form) {
        setSubmitError(check.errors.form);
      }
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...(check.sanitized as SubmissionPayload), website }),
      });

      const parsed = await safeReadJsonResponse<{
        ok?: boolean;
        id?: string;
        message?: string;
        emailDelivered?: boolean;
        notificationEmail?: string;
        error?: string;
        errors?: Record<string, string>;
      }>(response);
      const data = parsed.data;

      if (!parsed.ok || !data?.ok) {
        if (data?.errors) {
          setErrors(data.errors);
        }
        setSubmitError(
          data?.error ||
            `We could not send your submission online right now. Please email ${churchConfig.contact.email} or message WhatsApp (${churchConfig.contact.phone}).`,
        );
        return;
      }

      const referenceId = data.id || 'RECEIVED';
      const targetEmail = data.notificationEmail || churchConfig.contact.email;
      const mailtoHref = buildSubmissionEmailHref(targetEmail, check.sanitized, referenceId);
      const whatsappHref = buildSubmissionWhatsAppUrl(
        churchConfig.contact.whatsappNumber,
        check.sanitized,
        referenceId,
      );

      setReceipt({
        id: referenceId,
        message: data.message || 'Your submission has been received.',
        emailDelivered: Boolean(data.emailDelivered),
        notificationEmail: targetEmail,
        mailtoHref,
        whatsappHref,
      });
    } catch {
      setSubmitError(
        `Network error while sending your form. You can still send directly via WhatsApp (${churchConfig.contact.phone}) or email (${churchConfig.contact.email}) below.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const draftPayload = buildDraftPayload();
  const directEmailHref = buildSubmissionEmailHref(churchConfig.contact.email, draftPayload);
  const directWhatsAppHref = buildSubmissionWhatsAppUrl(
    churchConfig.contact.whatsappNumber,
    draftPayload,
  );

  if (receipt) {
    return (
      <div
        ref={receiptRef}
        role="status"
        aria-live="polite"
        className="scroll-mt-24 bg-white border border-[#E4DFD5] rounded-lg p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2
            className="w-7 h-7 text-[#14532D] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#846338] tabular-nums">
              Reference &middot; {receipt.id}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171614] mt-1">
              {mode === 'prayer'
                ? 'Prayer Request Logged'
                : mode === 'visitor'
                  ? 'We Look Forward to Welcoming You'
                  : mode === 'member'
                    ? 'Membership Registration Logged'
                    : 'Enquiry Received'}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#57534E] leading-relaxed">
              {receipt.message}
              {receipt.emailDelivered && receipt.notificationEmail
                ? ` Forwarded directly to ${receipt.notificationEmail}.`
                : ` Route a copy directly to our official WhatsApp (${churchConfig.contact.phone}) or email (${receipt.notificationEmail || churchConfig.contact.email}) below for immediate confirmation.`}
            </p>
          </div>
        </div>

        <div className="p-5 rounded-lg bg-[#F8F6F1] border border-[#E4DFD5] space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#846338]">
            Official Church Delivery Channels
          </p>
          <p className="text-xs sm:text-sm text-[#57534E]">
            Your details are pre-filled below so you can message the pastoral office immediately on
            WhatsApp or send directly via email to{' '}
            <strong className="font-medium text-[#171614]">
              {receipt.notificationEmail || churchConfig.contact.email}
            </strong>
            .
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={receipt.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#14532D] rounded-md hover:bg-[#0F3F22] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Send via WhatsApp ({churchConfig.contact.phone})</span>
            </a>
            <a
              href={receipt.mailtoHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#162C4E] bg-white border border-[#162C4E] rounded-md hover:bg-[#162C4E] hover:text-white transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>
                {receipt.emailDelivered
                  ? `Email Copy (${receipt.notificationEmail})`
                  : `Send to ${receipt.notificationEmail}`}
              </span>
            </a>
          </div>
        </div>

        <div>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-[#57534E] border border-[#D6CFC3] rounded-md hover:bg-[#EFECE5] hover:text-[#171614] transition-colors whitespace-nowrap"
          >
            {mode === 'prayer'
              ? 'Submit Another Prayer Request'
              : mode === 'visitor'
                ? 'Submit Another Visit Note'
                : mode === 'member'
                  ? 'Register Another Member'
                  : 'Send Another Message'}
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full px-3.5 py-2.5 text-sm text-[#171614] bg-white border rounded-md transition-colors placeholder:text-[#78716C] focus:outline-none focus:ring-2 focus:ring-[#162C4E]/20 focus:border-[#162C4E]';

  const fieldBorder = (name: string) =>
    errors[name] ? 'border-[#991B1B]' : 'border-[#D6CFC3]';

  const renderBranchSelector = (idPrefix: string) => (
    <div>
      <label
        htmlFor={`${idPrefix}-preferredBranch`}
        className="block text-sm font-medium text-[#171614] mb-1.5"
      >
        Campus / Branch Office
      </label>
      <select
        id={`${idPrefix}-preferredBranch`}
        name="preferredBranch"
        value={preferredBranch}
        onChange={(e) => setPreferredBranch(e.target.value as PreferredBranch)}
        className={`${inputBase} border-[#D6CFC3]`}
      >
        <option value="nigeria">
          Nigeria Headquarters &middot; Ikot Anwa, Ukana ({churchConfig.contact.phone})
        </option>
        <option value="canada">
          Canada Church Office &middot; 15370 Danby Rd, Georgetown ON ({churchConfig.contact.canadaPhone})
        </option>
        <option value="online">Online Worship &amp; Global Fellowship</option>
      </select>
    </div>
  );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#E4DFD5] rounded-lg p-6 sm:p-8 space-y-5"
    >
      {/* Hidden anti-spam honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${mode}-website`}>Website</label>
        <input
          id={`${mode}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {mode === 'visitor' && (
        <>
          {renderBranchSelector('visitor')}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="visitor-fullName"
                className="block text-sm font-medium text-[#171614] mb-1.5"
              >
                Full Name <span className="text-[#991B1B]">*</span>
              </label>
              <input
                id="visitor-fullName"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                }}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'visitor-fullName-err' : undefined}
                placeholder="Your full name"
                className={`${inputBase} ${fieldBorder('fullName')}`}
              />
              {errors.fullName && (
                <p id="visitor-fullName-err" className="mt-1.5 text-xs text-[#991B1B]">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="visitor-phone"
                className="block text-sm font-medium text-[#171614] mb-1.5"
              >
                Phone Number <span className="text-[#991B1B]">*</span>
              </label>
              <input
                id="visitor-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                }}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'visitor-phone-err' : undefined}
                placeholder={
                  preferredBranch === 'canada'
                    ? churchConfig.contact.canadaPhone
                    : churchConfig.contact.phone
                }
                className={`${inputBase} ${fieldBorder('phone')}`}
              />
              {errors.phone && (
                <p id="visitor-phone-err" className="mt-1.5 text-xs text-[#991B1B]">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="visitor-email"
                className="block text-sm font-medium text-[#171614] mb-1.5"
              >
                Email Address <span className="text-[#78716C] font-normal">(Optional)</span>
              </label>
              <input
                id="visitor-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'visitor-email-err' : undefined}
                placeholder="you@example.com"
                className={`${inputBase} ${fieldBorder('email')}`}
              />
              {errors.email && (
                <p id="visitor-email-err" className="mt-1.5 text-xs text-[#991B1B]">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="visitor-visitDate"
                className="block text-sm font-medium text-[#171614] mb-1.5"
              >
                Planned Date of Visit{' '}
                <span className="text-[#78716C] font-normal">(Optional)</span>
              </label>
              <input
                id="visitor-visitDate"
                name="visitDate"
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className={`${inputBase} border-[#D6CFC3]`}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="visitor-message"
              className="block text-sm font-medium text-[#171614] mb-1.5"
            >
              Message or Questions{' '}
              <span className="text-[#78716C] font-normal">(Optional)</span>
            </label>
            <textarea
              id="visitor-message"
              name="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Let us know if you are bringing children, need directions, or have any questions."
              className={`${inputBase} border-[#D6CFC3]`}
            />
          </div>

          <div>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                id="visitor-consent"
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  if (errors.consent) setErrors((prev) => ({ ...prev, consent: '' }));
                }}
                aria-invalid={Boolean(errors.consent)}
                className="mt-1 h-4 w-4 rounded border-[#D6CFC3] text-[#162C4E] focus:ring-[#162C4E]"
              />
              <span className="text-sm text-[#57534E] leading-snug">
                I consent to {churchConfig.identity.name} contacting me to help welcome me for my
                visit. <span className="text-[#991B1B]">*</span>
              </span>
            </label>
            {errors.consent && (
              <p className="mt-1.5 text-xs text-[#991B1B]">{errors.consent}</p>
            )}
          </div>
        </>
      )}

      {mode === 'prayer' && (
        <>
          <div className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#EFECE5] text-sm text-[#57534E]">
            <Lock className="w-4 h-4 text-[#162C4E] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Your request is treated with reverence and care. It is routed privately to{' '}
              <strong className="font-medium text-[#171614]">{churchConfig.contact.email}</strong>{' '}
              and can also be sent straight to our official WhatsApp prayer line (
              <strong className="font-medium text-[#171614] tabular-nums">
                {churchConfig.contact.phone}
              </strong>
              ).
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="prayer-fullName"
                className="block text-sm font-medium text-[#171614] mb-1.5"
              >
                Your Name <span className="text-[#78716C] font-normal">(Optional)</span>
              </label>
              <input
                id="prayer-fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="You may leave this blank"
                className={`${inputBase} border-[#D6CFC3]`}
              />
            </div>

            <div>
              <label
                htmlFor="prayer-contactInfo"
                className="block text-sm font-medium text-[#171614] mb-1.5"
              >
                Phone or Email{' '}
                <span className="text-[#78716C] font-normal">(Optional)</span>
              </label>
              <input
                id="prayer-contactInfo"
                name="contactInfo"
                type="text"
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder="Only if you'd like pastoral follow-up"
                className={`${inputBase} border-[#D6CFC3]`}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="prayer-request"
              className="block text-sm font-medium text-[#171614] mb-1.5"
            >
              Prayer Request <span className="text-[#991B1B]">*</span>
            </label>
            <textarea
              id="prayer-request"
              name="prayerRequest"
              rows={5}
              required
              value={prayerRequest}
              onChange={(e) => {
                setPrayerRequest(e.target.value);
                if (errors.prayerRequest)
                  setErrors((prev) => ({ ...prev, prayerRequest: '' }));
              }}
              aria-invalid={Boolean(errors.prayerRequest)}
              aria-describedby={errors.prayerRequest ? 'prayer-request-err' : undefined}
              placeholder="Share how our pastoral team and intercessors can pray for you today..."
              className={`${inputBase} ${fieldBorder('prayerRequest')}`}
            />
            {errors.prayerRequest && (
              <p id="prayer-request-err" className="mt-1.5 text-xs text-[#991B1B]">
                {errors.prayerRequest}
              </p>
            )}
          </div>

          <fieldset>
            <legend className="block text-sm font-medium text-[#171614] mb-2">
              Privacy Preference
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                className={`flex items-start gap-2.5 p-3 rounded-md border cursor-pointer transition-colors ${
                  privacyPreference === 'prayer_team'
                    ? 'border-[#162C4E] bg-[#F8FAFC]'
                    : 'border-[#E4DFD5] hover:bg-[#F8F6F1]'
                }`}
              >
                <input
                  type="radio"
                  name="privacyPreference"
                  value="prayer_team"
                  checked={privacyPreference === 'prayer_team'}
                  onChange={() => setPrivacyPreference('prayer_team')}
                  className="mt-1 text-[#162C4E]"
                />
                <span className="text-sm">
                  <span className="block font-medium text-[#171614]">
                    Share with Prayer Team
                  </span>
                  <span className="block text-xs text-[#57534E] mt-0.5">
                    Prayed over by our pastors and vetted prayer ministry team.
                  </span>
                </span>
              </label>

              <label
                className={`flex items-start gap-2.5 p-3 rounded-md border cursor-pointer transition-colors ${
                  privacyPreference === 'senior_pastor_only'
                    ? 'border-[#162C4E] bg-[#F8FAFC]'
                    : 'border-[#E4DFD5] hover:bg-[#F8F6F1]'
                }`}
              >
                <input
                  type="radio"
                  name="privacyPreference"
                  value="senior_pastor_only"
                  checked={privacyPreference === 'senior_pastor_only'}
                  onChange={() => setPrivacyPreference('senior_pastor_only')}
                  className="mt-1 text-[#162C4E]"
                />
                <span className="text-sm">
                  <span className="block font-medium text-[#171614]">
                    Senior Pastor Only
                  </span>
                  <span className="block text-xs text-[#57534E] mt-0.5">
                    Kept strictly confidential for pastoral prayer only.
                  </span>
                </span>
              </label>
            </div>
          </fieldset>

          <div>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                id="prayer-consent"
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  if (errors.consent) setErrors((prev) => ({ ...prev, consent: '' }));
                }}
                aria-invalid={Boolean(errors.consent)}
                className="mt-1 h-4 w-4 rounded border-[#D6CFC3] text-[#162C4E] focus:ring-[#162C4E]"
              />
              <span className="text-sm text-[#57534E] leading-snug">
                I consent to {churchConfig.identity.name} receiving and praying over this request
                according to my selected privacy preference.{' '}
                <span className="text-[#991B1B]">*</span>
              </span>
            </label>
            {errors.consent && (
              <p className="mt-1.5 text-xs text-[#991B1B]">{errors.consent}</p>
            )}
          </div>
        </>
      )}

      {mode === 'member' && (
        <>
          {renderBranchSelector('member')}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="member-fullName"
                className="block text-sm font-medium text-[#171614] mb-1.5"
              >
                Full Name <span className="text-[#991B1B]">*</span>
              </label>
              <input
                id="member-fullName"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                }}
                aria-invalid={Boolean(errors.fullName)}
                placeholder="Your full name"
                className={`${inputBase} ${fieldBorder('fullName')}`}
              />
              {errors.fullName && (
                <p className="mt-1.5 text-xs text-[#991B1B]">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="member-phone"
                className="block text-sm font-medium text-[#171614] mb-1.5"
              >
                Phone / WhatsApp Number <span className="text-[#991B1B]">*</span>
              </label>
              <input
                id="member-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                }}
                aria-invalid={Boolean(errors.phone)}
                placeholder={
                  preferredBranch === 'canada'
                    ? churchConfig.contact.canadaPhone
                    : churchConfig.contact.phone
                }
                className={`${inputBase} ${fieldBorder('phone')}`}
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs text-[#991B1B]">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="member-email"
                className="block text-sm font-medium text-[#171614] mb-1.5"
              >
                Email Address <span className="text-[#991B1B]">*</span>
              </label>
              <input
                id="member-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                }}
                aria-invalid={Boolean(errors.email)}
                placeholder="you@example.com"
                className={`${inputBase} ${fieldBorder('email')}`}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-[#991B1B]">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="member-departmentInterest"
                className="block text-sm font-medium text-[#171614] mb-1.5"
              >
                Ministry / Department Interest{' '}
                <span className="text-[#78716C] font-normal">(Optional)</span>
              </label>
              <select
                id="member-departmentInterest"
                name="departmentInterest"
                value={departmentInterest}
                onChange={(e) => setDepartmentInterest(e.target.value)}
                className={`${inputBase} border-[#D6CFC3]`}
              >
                <option value="">General Fellowship Membership</option>
                {churchConfig.ministries.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="member-address"
              className="block text-sm font-medium text-[#171614] mb-1.5"
            >
              Residential Area / City{' '}
              <span className="text-[#78716C] font-normal">(Optional)</span>
            </label>
            <input
              id="member-address"
              name="address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder={
                preferredBranch === 'canada'
                  ? 'e.g., Georgetown / Halton Hills, ON'
                  : 'e.g., Ikot Anwa, Ukana, Essien Udim LGA'
              }
              className={`${inputBase} border-[#D6CFC3]`}
            />
          </div>

          <div>
            <label
              htmlFor="member-message"
              className="block text-sm font-medium text-[#171614] mb-1.5"
            >
              Household Notes or Prayer Needs{' '}
              <span className="text-[#78716C] font-normal">(Optional)</span>
            </label>
            <textarea
              id="member-message"
              name="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share family members joining with you, baptism interest, or pastoral care notes."
              className={`${inputBase} border-[#D6CFC3]`}
            />
          </div>

          <div>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                id="member-consent"
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  if (errors.consent) setErrors((prev) => ({ ...prev, consent: '' }));
                }}
                aria-invalid={Boolean(errors.consent)}
                className="mt-1 h-4 w-4 rounded border-[#D6CFC3] text-[#162C4E] focus:ring-[#162C4E]"
              />
              <span className="text-sm text-[#57534E] leading-snug">
                I consent to {churchConfig.identity.name} recording my membership details for
                pastoral follow-up and church fellowship care.{' '}
                <span className="text-[#991B1B]">*</span>
              </span>
            </label>
            {errors.consent && (
              <p className="mt-1.5 text-xs text-[#991B1B]">{errors.consent}</p>
            )}
          </div>
        </>
      )}

      {mode === 'contact' && (
        <>
          {renderBranchSelector('contact')}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-fullName"
                className="block text-sm font-medium text-[#171614] mb-1.5"
              >
                Full Name <span className="text-[#991B1B]">*</span>
              </label>
              <input
                id="contact-fullName"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                }}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'contact-fullName-err' : undefined}
                placeholder="Your full name"
                className={`${inputBase} ${fieldBorder('fullName')}`}
              />
              {errors.fullName && (
                <p id="contact-fullName-err" className="mt-1.5 text-xs text-[#991B1B]">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-[#171614] mb-1.5"
              >
                Email Address <span className="text-[#991B1B]">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-err' : undefined}
                placeholder="you@example.com"
                className={`${inputBase} ${fieldBorder('email')}`}
              />
              {errors.email && (
                <p id="contact-email-err" className="mt-1.5 text-xs text-[#991B1B]">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-phone"
                className="block text-sm font-medium text-[#171614] mb-1.5"
              >
                Phone Number{' '}
                <span className="text-[#78716C] font-normal">(Optional)</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                }}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'contact-phone-err' : undefined}
                placeholder={
                  preferredBranch === 'canada'
                    ? churchConfig.contact.canadaPhone
                    : churchConfig.contact.phone
                }
                className={`${inputBase} ${fieldBorder('phone')}`}
              />
              {errors.phone && (
                <p id="contact-phone-err" className="mt-1.5 text-xs text-[#991B1B]">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-sm font-medium text-[#171614] mb-1.5"
              >
                Subject <span className="text-[#991B1B]">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors((prev) => ({ ...prev, subject: '' }));
                }}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-err' : undefined}
                placeholder="General enquiry, ministry question..."
                className={`${inputBase} ${fieldBorder('subject')}`}
              />
              {errors.subject && (
                <p id="contact-subject-err" className="mt-1.5 text-xs text-[#991B1B]">
                  {errors.subject}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium text-[#171614] mb-1.5"
            >
              Message <span className="text-[#991B1B]">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
              }}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-err' : undefined}
              placeholder="How can our Nigeria or Canada church office help you?"
              className={`${inputBase} ${fieldBorder('message')}`}
            />
            {errors.message && (
              <p id="contact-message-err" className="mt-1.5 text-xs text-[#991B1B]">
                {errors.message}
              </p>
            )}
          </div>
        </>
      )}

      <div className="pt-2 space-y-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#162C4E] rounded-md hover:bg-[#0F203A] disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
        >
          {isSubmitting ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="w-4 h-4" aria-hidden="true" />
          )}
          <span>
            {isSubmitting
              ? 'Sending...'
              : mode === 'visitor'
                ? 'Submit Visit Details'
                : mode === 'prayer'
                  ? 'Send Prayer Request'
                  : mode === 'member'
                    ? 'Submit Member Registration'
                    : 'Send Message'}
          </span>
        </button>

        <div className="pt-4 border-t border-[#E4DFD5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#57534E]">
          <span>
            Direct delivery to{' '}
            <strong className="font-medium text-[#171614]">{churchConfig.contact.email}</strong> or
            official WhatsApp:
          </span>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={directWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp ({churchConfig.contact.phone})</span>
            </a>
            <span aria-hidden="true" className="text-[#C6BEB0]">
              &middot;
            </span>
            <a
              href={directEmailHref}
              className="inline-flex items-center gap-1.5 font-medium text-[#162C4E] hover:underline underline-offset-4 whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Email ({churchConfig.contact.email})</span>
            </a>
          </div>
        </div>
      </div>
    </form>
  );
}
