import { readJsonBody, sendJson, type ServerlessRequest, type ServerlessResponse } from './_vercelTypes.ts';
import {
  getDefaultMemberFormConfig,
  parseGoogleFormUrl,
  type MemberFormConfig,
} from '../src/utils/memberFormLogic.ts';

export default async function handler(req: ServerlessRequest, res: ServerlessResponse) {
  if (req.method === 'DELETE') {
    sendJson(res, 200, { ok: true, config: getDefaultMemberFormConfig() });
    return;
  }

  if (req.method === 'POST') {
    const body = await readJsonBody<{ formUrl?: unknown; formTitle?: unknown }>(req);
    const rawUrl = typeof body.formUrl === 'string' ? body.formUrl : '';
    const formTitleRaw = typeof body.formTitle === 'string' ? body.formTitle.trim() : '';
    const parsed = parseGoogleFormUrl(rawUrl);

    if (!parsed.valid) {
      sendJson(res, 400, {
        ok: false,
        error: parsed.error || 'Please enter a valid Google Form link.',
      });
      return;
    }

    const config: MemberFormConfig = {
      viewUrl: parsed.viewUrl,
      embedUrl: parsed.embedUrl,
      formTitle: formTitleRaw.slice(0, 120) || "God's Palace Member Registration Form",
      updatedAt: new Date().toISOString(),
    };
    sendJson(res, 200, { ok: true, config });
    return;
  }

  const envUrl = (process.env.MEMBER_GOOGLE_FORM_URL || '').trim();
  if (envUrl) {
    const parsedEnv = parseGoogleFormUrl(envUrl);
    if (parsedEnv.valid) {
      sendJson(res, 200, {
        ok: true,
        config: {
          viewUrl: parsedEnv.viewUrl,
          embedUrl: parsedEnv.embedUrl,
          formTitle: "God's Palace Member Registration Form",
          updatedAt: new Date().toISOString(),
          isDefault: false,
        },
      });
      return;
    }
  }

  sendJson(res, 200, { ok: true, config: getDefaultMemberFormConfig() });
}
