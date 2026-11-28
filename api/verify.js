const { getCodes, codeMatches, normalizeCode, makeToken, cookieOpts } = require('./_auth');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Método no permitido' });
    return;
  }
  const expected = getCodes();
  if (!expected.length) {
    res.status(500).json({ ok: false, error: 'Código no configurado' });
    return;
  }
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const code = normalizeCode(body?.code);
  if (!codeMatches(code, expected)) {
    res.status(401).json({ ok: false, error: 'Código incorrecto.' });
    return;
  }
  const token = makeToken();
  res.setHeader('Set-Cookie', `unknow_auth=${token}; ${cookieOpts()}`);
  res.status(200).json({ ok: true });
};
