const crypto = require('crypto');

function normalizeCode(value) {
  return String(value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function getSecret() {
  return process.env.ACCESS_SECRET || '';
}

function getCodes() {
  const raw = [
    process.env.ACCESS_CODE,
    process.env.ACCESS_CODE_2,
    ...String(process.env.ACCESS_CODES || '').split(/[,\s]+/),
  ];
  const seen = new Set();
  const codes = [];
  for (const item of raw) {
    const code = normalizeCode(item);
    if (code && !seen.has(code)) {
      seen.add(code);
      codes.push(code);
    }
  }
  return codes;
}

function getCode() {
  return getCodes()[0] || '';
}

function codeMatches(code, codes) {
  const submitted = Buffer.from(normalizeCode(code));
  let ok = false;
  for (const expected of codes) {
    const exp = Buffer.from(expected);
    if (submitted.length !== exp.length) continue;
    try {
      if (crypto.timingSafeEqual(submitted, exp)) ok = true;
    } catch {
      // keep checking remaining codes
    }
  }
  return ok;
}

function sign(payload) {
  return crypto.createHmac('sha256', getSecret()).update(payload).digest('hex');
}

function makeToken() {
  const exp = Date.now() + 7 * 24 * 60 * 60 * 1000;
  const payload = `ok.${exp}`;
  return `${payload}.${sign(payload)}`;
}

function checkToken(token) {
  if (!token || !getSecret()) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [ok, exp, sig] = parts;
  if (ok !== 'ok') return false;
  if (Number(exp) < Date.now()) return false;
  const payload = `${ok}.${exp}`;
  const expected = sign(payload);
  try {
    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}

function cookieOpts() {
  return [
    'Path=/',
    'HttpOnly',
    'Secure',
    'SameSite=Lax',
    `Max-Age=${7 * 24 * 60 * 60}`,
  ].join('; ');
}

module.exports = { getCode, getCodes, codeMatches, normalizeCode, makeToken, checkToken, cookieOpts };
