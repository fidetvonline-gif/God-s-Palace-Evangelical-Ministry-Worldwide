import test from 'node:test';
import assert from 'node:assert/strict';
import { parseJsonTextSafely, safeReadJsonResponse } from './httpJson';

test('parseJsonTextSafely parses valid JSON objects and arrays', () => {
  const obj = parseJsonTextSafely<{ ok: boolean }>('{"ok":true}');
  assert.equal(obj.isJson, true);
  assert.deepEqual(obj.data, { ok: true });

  const arr = parseJsonTextSafely<number[]>('[1, 2, 3]');
  assert.equal(arr.isJson, true);
  assert.deepEqual(arr.data, [1, 2, 3]);
});

test('parseJsonTextSafely gracefully rejects Vercel 404 plain text and HTML pages', () => {
  const vercel404 = parseJsonTextSafely('The page could not be found');
  assert.equal(vercel404.isJson, false);
  assert.equal(vercel404.data, null);

  const html404 = parseJsonTextSafely('<!doctype html><html><body>404</body></html>');
  assert.equal(html404.isJson, false);
  assert.equal(html404.data, null);
});

test('safeReadJsonResponse handles non-JSON 404 Response without throwing', async () => {
  const res = new Response('The page could not be found', {
    status: 404,
    headers: { 'Content-Type': 'text/plain' },
  });
  const parsed = await safeReadJsonResponse<{ ok: boolean }>(res);
  assert.equal(parsed.ok, false);
  assert.equal(parsed.status, 404);
  assert.equal(parsed.isJson, false);
  assert.equal(parsed.data, null);
});
