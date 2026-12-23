import crypto from 'node:crypto';
import { readJsonBody, sendJson, type ServerlessRequest, type ServerlessResponse } from './_vercelTypes.js';
import { validateSubmission } from '../src/utils/churchLogic.js';
import { buildSubmissionEmailContent, dispatchChurchEmail } from '../src/services/emailNotifier.js';

export default async function handler(req: ServerlessRequest, res: ServerlessResponse) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  const body = await readJsonBody(req);
  const validation = validateSubmission(body);

  if (validation.isSpam) {
    sendJson(res, 400, { ok: false, error: 'Unable to process submission.' });
    return;
  }

  if (!validation.valid || !validation.sanitized) {
    sendJson(res, 400, {
      ok: false,
      error: 'Please check the highlighted fields and try again.',
      errors: validation.errors,
    });
    return;
  }

  const id = `GH-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  try {
    const emailResult = await dispatchChurchEmail(
      buildSubmissionEmailContent(id, submittedAt, validation.sanitized),
    );

    const confirmationMessage =
      validation.sanitized.type === 'prayer'
        ? 'Your prayer request has been received safely and routed according to your privacy preference.'
        : validation.sanitized.type === 'visitor'
          ? 'Thank you for planning a visit with us! Our welcome team looks forward to greeting you.'
          : validation.sanitized.type === 'member'
            ? 'Welcome to the GPEMWW family! Your membership details have been logged for pastoral care.'
            : 'Thank you for reaching out. Our church office will respond as soon as possible.';

    sendJson(res, 201, {
      ok: true,
      id,
      submittedAt,
      emailDelivered: emailResult.delivered,
      notificationEmail: emailResult.recipient,
      message: confirmationMessage,
    });
  } catch {
    sendJson(res, 500, {
      ok: false,
      error: 'We could not send your submission right now. Please try again or call the church office.',
    });
  }
}
