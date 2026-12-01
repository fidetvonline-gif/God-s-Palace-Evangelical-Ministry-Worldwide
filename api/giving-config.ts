import { sendJson, type ServerlessRequest, type ServerlessResponse } from './_vercelTypes.ts';
import {
  getDefaultGivingConfig,
  isValidAccountNumber,
  normalizeAccountNumber,
} from '../src/utils/givingLogic.ts';

export default async function handler(_req: ServerlessRequest, res: ServerlessResponse) {
  const envBank = (process.env.CHURCH_BANK_NAME || '').trim();
  const envAccountNumber = normalizeAccountNumber(process.env.CHURCH_ACCOUNT_NUMBER || '');
  const envAccountName =
    (process.env.CHURCH_ACCOUNT_NAME || '').trim() || "God's Palace Evangelical Ministry Worldwide";

  if (envBank.length >= 2 && isValidAccountNumber(envAccountNumber)) {
    sendJson(res, 200, {
      ok: true,
      config: {
        primaryAccount: {
          bankName: envBank,
          accountName: envAccountName,
          accountNumber: envAccountNumber,
        },
        transferInstructions: getDefaultGivingConfig().transferInstructions,
        isConfigured: true,
        updatedAt: new Date().toISOString(),
        source: 'env',
      },
    });
    return;
  }

  sendJson(res, 200, { ok: true, config: getDefaultGivingConfig() });
}
