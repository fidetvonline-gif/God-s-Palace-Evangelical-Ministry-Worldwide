import crypto from 'node:crypto';
import { readJsonBody, sendJson, type ServerlessRequest, type ServerlessResponse } from './_vercelTypes.ts';
import { buildTransferNarration, validateGivingSubmission } from '../src/utils/givingLogic.ts';
import { buildGivingEmailContent, dispatchChurchEmail } from '../src/services/emailNotifier.ts';

export default async function handler(req: ServerlessRequest, res: ServerlessResponse) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  const body = await readJsonBody(req);
  const validation = validateGivingSubmission(body);

  if (validation.isSpam) {
    sendJson(res, 400, { ok: false, error: 'Unable to process submission.' });
    return;
  }

  if (!validation.valid || !validation.sanitized) {
    sendJson(res, 400, {
      ok: false,
      error: 'Please check the highlighted giving details and try again.',
      errors: validation.errors,
    });
    return;
  }

  const id = `GP-GIVE-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const submittedAt = new Date().toISOString();
  const narration = buildTransferNarration(
    validation.sanitized.category,
    validation.sanitized.giverName,
    validation.sanitized.isAnonymous,
  );

  try {
    const emailResult = await dispatchChurchEmail(
      buildGivingEmailContent(id, submittedAt, narration, validation.sanitized),
    );

    sendJson(res, 201, {
      ok: true,
      id,
      submittedAt,
      narration,
      emailDelivered: emailResult.delivered,
      notificationEmail: emailResult.recipient,
      message:
        'Thank you for your faithful giving! Our finance team has received your transfer notification.',
    });
  } catch {
    sendJson(res, 500, {
      ok: false,
      error:
        'We could not record your giving confirmation right now. Please try again or reach us on WhatsApp.',
    });
  }
}
