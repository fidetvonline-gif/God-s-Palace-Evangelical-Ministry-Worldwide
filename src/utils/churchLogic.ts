export type SubmissionType = 'visitor' | 'prayer' | 'contact' | 'member';

export type PrayerPrivacyPreference = 'prayer_team' | 'senior_pastor_only';

export type PreferredBranch = 'nigeria' | 'canada' | 'online';

export interface VisitorSubmissionInput {
  type: 'visitor';
  fullName: string;
  phone: string;
  email?: string;
  visitDate?: string;
  preferredBranch?: PreferredBranch;
  message?: string;
  consent: boolean;
  website?: string; // Honeypot field (must remain empty)
}

export interface PrayerSubmissionInput {
  type: 'prayer';
  fullName?: string;
  contactInfo?: string;
  prayerRequest: string;
  privacyPreference: PrayerPrivacyPreference;
  consent: boolean;
  website?: string; // Honeypot field
}

export interface ContactSubmissionInput {
  type: 'contact';
  fullName: string;
  email: string;
  phone?: string;
  preferredBranch?: PreferredBranch;
  subject: string;
  message: string;
  website?: string; // Honeypot field
}

export interface MemberSubmissionInput {
  type: 'member';
  fullName: string;
  phone: string;
  email: string;
  preferredBranch: PreferredBranch;
  address?: string;
  departmentInterest?: string;
  message?: string;
  consent: boolean;
  website?: string; // Honeypot field
}

export type SubmissionPayload =
  | VisitorSubmissionInput
  | PrayerSubmissionInput
  | ContactSubmissionInput
  | MemberSubmissionInput;

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  isSpam: boolean;
  sanitized?: SubmissionPayload;
}

export type ActivityStatus = 'upcoming' | 'completed';

export interface ChurchActivityItem {
  id: string;
  title: string;
  category: string;
  date: string;
  isoDate: string;
  time: string;
  venue: string;
  status: ActivityStatus;
  description: string;
  image?: string;
  registrationLabel?: string;
  registrationHref?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,20}$/;

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function cleanBranch(value: unknown): PreferredBranch | undefined {
  if (value === 'nigeria' || value === 'canada' || value === 'online') {
    return value;
  }
  return undefined;
}

export function formatBranchLabel(branch?: PreferredBranch): string {
  switch (branch) {
    case 'canada':
      return 'Canada Church Office (15370 Danby Rd, Georgetown ON)';
    case 'online':
      return 'Online Fellowship';
    case 'nigeria':
    default:
      return 'Nigeria Headquarters (Ikot Anwa, Ukana)';
  }
}

export function validateSubmission(input: unknown): ValidationResult {
  if (!input || typeof input !== 'object') {
    return { valid: false, isSpam: false, errors: { form: 'Invalid submission payload.' } };
  }

  const raw = input as Record<string, unknown>;
  const honeypot = cleanText(raw.website, 200);
  if (honeypot.length > 0) {
    return {
      valid: false,
      isSpam: true,
      errors: { form: 'Submission rejected by spam protection.' },
    };
  }

  const type = raw.type;
  const errors: Record<string, string> = {};

  if (type === 'visitor') {
    const fullName = cleanText(raw.fullName, 120);
    const phone = cleanText(raw.phone, 40);
    const email = cleanText(raw.email, 160);
    const visitDate = cleanText(raw.visitDate, 40);
    const preferredBranch = cleanBranch(raw.preferredBranch);
    const message = cleanText(raw.message, 2000);
    const consent = raw.consent === true;

    if (fullName.length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!PHONE_REGEX.test(phone)) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (email.length > 0 && !EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address or leave it blank.';
    }
    if (!consent) {
      errors.consent = 'Please confirm that we may contact you regarding your visit.';
    }

    if (Object.keys(errors).length > 0) {
      return { valid: false, isSpam: false, errors };
    }

    return {
      valid: true,
      isSpam: false,
      errors: {},
      sanitized: {
        type: 'visitor',
        fullName,
        phone,
        email: email || undefined,
        visitDate: visitDate || undefined,
        preferredBranch,
        message: message || undefined,
        consent: true,
      },
    };
  }

  if (type === 'prayer') {
    const fullName = cleanText(raw.fullName, 120);
    const contactInfo = cleanText(raw.contactInfo, 160);
    const prayerRequest = cleanText(raw.prayerRequest, 3000);
    const privacyPreference: PrayerPrivacyPreference =
      raw.privacyPreference === 'senior_pastor_only' ? 'senior_pastor_only' : 'prayer_team';
    const consent = raw.consent === true;

    if (prayerRequest.length < 5) {
      errors.prayerRequest = 'Please share your prayer request (at least 5 characters).';
    }
    if (!consent) {
      errors.consent = 'Please confirm your privacy consent before submitting.';
    }

    if (Object.keys(errors).length > 0) {
      return { valid: false, isSpam: false, errors };
    }

    return {
      valid: true,
      isSpam: false,
      errors: {},
      sanitized: {
        type: 'prayer',
        fullName: fullName || undefined,
        contactInfo: contactInfo || undefined,
        prayerRequest,
        privacyPreference,
        consent: true,
      },
    };
  }

  if (type === 'contact') {
    const fullName = cleanText(raw.fullName, 120);
    const email = cleanText(raw.email, 160);
    const phone = cleanText(raw.phone, 40);
    const preferredBranch = cleanBranch(raw.preferredBranch);
    const subject = cleanText(raw.subject, 160);
    const message = cleanText(raw.message, 3000);

    if (fullName.length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (phone.length > 0 && !PHONE_REGEX.test(phone)) {
      errors.phone = 'Please enter a valid phone number or leave it blank.';
    }
    if (subject.length < 2) {
      errors.subject = 'Please enter a subject for your message.';
    }
    if (message.length < 10) {
      errors.message = 'Please enter a message (at least 10 characters).';
    }

    if (Object.keys(errors).length > 0) {
      return { valid: false, isSpam: false, errors };
    }

    return {
      valid: true,
      isSpam: false,
      errors: {},
      sanitized: {
        type: 'contact',
        fullName,
        email,
        phone: phone || undefined,
        preferredBranch,
        subject,
        message,
      },
    };
  }

  if (type === 'member') {
    const fullName = cleanText(raw.fullName, 120);
    const phone = cleanText(raw.phone, 40);
    const email = cleanText(raw.email, 160);
    const preferredBranch: PreferredBranch = cleanBranch(raw.preferredBranch) ?? 'nigeria';
    const address = cleanText(raw.address, 240);
    const departmentInterest = cleanText(raw.departmentInterest, 120);
    const message = cleanText(raw.message, 2000);
    const consent = raw.consent === true;

    if (fullName.length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!PHONE_REGEX.test(phone)) {
      errors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!consent) {
      errors.consent = 'Please confirm that we may add your details to our church fellowship care.';
    }

    if (Object.keys(errors).length > 0) {
      return { valid: false, isSpam: false, errors };
    }

    return {
      valid: true,
      isSpam: false,
      errors: {},
      sanitized: {
        type: 'member',
        fullName,
        phone,
        email,
        preferredBranch,
        address: address || undefined,
        departmentInterest: departmentInterest || undefined,
        message: message || undefined,
        consent: true,
      },
    };
  }

  return {
    valid: false,
    isSpam: false,
    errors: { form: 'Unsupported form submission type.' },
  };
}

export function createSubmissionFingerprint(payload: SubmissionPayload): string {
  switch (payload.type) {
    case 'visitor':
      return `visitor|${payload.fullName.toLowerCase()}|${payload.phone}`;
    case 'prayer':
      return `prayer|${payload.prayerRequest.toLowerCase().slice(0, 120)}|${payload.privacyPreference}`;
    case 'contact':
      return `contact|${payload.email.toLowerCase()}|${payload.subject.toLowerCase()}`;
    case 'member':
      return `member|${payload.email.toLowerCase()}|${payload.phone}`;
  }
}

export function isDuplicateSubmission(
  recentFingerprints: Map<string, number>,
  fingerprint: string,
  nowMs: number,
  windowMs = 60_000,
): boolean {
  for (const [key, ts] of recentFingerprints.entries()) {
    if (nowMs - ts > windowMs) {
      recentFingerprints.delete(key);
    }
  }
  const previous = recentFingerprints.get(fingerprint);
  if (previous !== undefined && nowMs - previous <= windowMs) {
    return true;
  }
  return false;
}

export function filterActivities(
  activities: ChurchActivityItem[],
  filter: 'all' | ActivityStatus,
): ChurchActivityItem[] {
  const filtered =
    filter === 'all'
      ? [...activities]
      : activities.filter((item) => item.status === filter);

  return filtered.sort((a, b) => {
    if (a.status !== b.status) {
      return a.status === 'upcoming' ? -1 : 1;
    }
    return a.status === 'upcoming'
      ? a.isoDate.localeCompare(b.isoDate)
      : b.isoDate.localeCompare(a.isoDate);
  });
}

export function buildWhatsAppUrl(phoneNumber: string, prefillText?: string): string {
  const digits = phoneNumber.replace(/[^\d]/g, '');
  if (!digits) return '#';
  const base = `https://wa.me/${digits}`;
  if (prefillText && prefillText.trim().length > 0) {
    return `${base}?text=${encodeURIComponent(prefillText.trim())}`;
  }
  return base;
}

export function buildSubmissionSummaryText(
  payload: SubmissionPayload,
  referenceId?: string,
): { subject: string; body: string } {
  const refLine = referenceId ? `Reference: ${referenceId}\n` : '';

  if (payload.type === 'prayer') {
    const privacyLabel =
      payload.privacyPreference === 'senior_pastor_only'
        ? 'Senior Pastor Only (Strictly Confidential)'
        : 'Pastoral & Prayer Team';
    return {
      subject: `[GPEMWW Prayer Request]${referenceId ? ` ${referenceId}` : ''} · ${privacyLabel}`,
      body: `Prayer Request — God's Palace Evangelical Ministry Worldwide (GPEMWW)\n${refLine}Privacy: ${privacyLabel}\nName: ${payload.fullName || 'Anonymous'}\nContact: ${payload.contactInfo || 'Not provided'}\n\nPrayer Request:\n${payload.prayerRequest}`,
    };
  }

  if (payload.type === 'visitor') {
    const branchLine = payload.preferredBranch
      ? `Campus: ${formatBranchLabel(payload.preferredBranch)}\n`
      : '';
    return {
      subject: `[GPEMWW Plan Your Visit] ${payload.fullName}${referenceId ? ` (${referenceId})` : ''}`,
      body: `Plan Your Visit — God's Palace Evangelical Ministry Worldwide (GPEMWW)\n${refLine}${branchLine}Full Name: ${payload.fullName}\nPhone: ${payload.phone}\nEmail: ${payload.email || 'Not provided'}\nPlanned Date: ${payload.visitDate || 'Not specified'}\n\nNotes:\n${payload.message || 'None'}`,
    };
  }

  if (payload.type === 'member') {
    return {
      subject: `[GPEMWW Member Registration] ${payload.fullName}${referenceId ? ` (${referenceId})` : ''}`,
      body: `Member Registration — God's Palace Evangelical Ministry Worldwide (GPEMWW)\n${refLine}Campus: ${formatBranchLabel(payload.preferredBranch)}\nFull Name: ${payload.fullName}\nPhone: ${payload.phone}\nEmail: ${payload.email}\nAddress: ${payload.address || 'Not provided'}\nMinistry Interest: ${payload.departmentInterest || 'General Fellowship'}\n\nAdditional Notes:\n${payload.message || 'None'}`,
    };
  }

  const branchLine = payload.preferredBranch
    ? `Campus: ${formatBranchLabel(payload.preferredBranch)}\n`
    : '';
  return {
    subject: `[GPEMWW Contact] ${payload.subject || 'Church Enquiry'} — ${payload.fullName}`,
    body: `Church Enquiry — God's Palace Evangelical Ministry Worldwide (GPEMWW)\n${refLine}${branchLine}Full Name: ${payload.fullName}\nEmail: ${payload.email}\nPhone: ${payload.phone || 'Not provided'}\nSubject: ${payload.subject}\n\nMessage:\n${payload.message}`,
  };
}

export function buildSubmissionWhatsAppUrl(
  whatsappNumber: string,
  payload: SubmissionPayload,
  referenceId?: string,
): string {
  const { body } = buildSubmissionSummaryText(payload, referenceId);
  return buildWhatsAppUrl(whatsappNumber, body);
}

export function buildSubmissionEmailHref(
  recipientEmail: string,
  payload: SubmissionPayload,
  referenceId?: string,
): string {
  const cleanRecipient = recipientEmail.replace(/[\r\n<>]/g, '').trim() || 'gpemww@gmail.com';
  const { subject, body } = buildSubmissionSummaryText(payload, referenceId);
  return `mailto:${encodeURIComponent(cleanRecipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildGoogleMapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function buildGoogleMapsEmbedUrl(address: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}
