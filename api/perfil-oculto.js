const { checkToken } = require('./_auth');
const { isHiddenSlug } = require('./_ocultos');
const pkg = require('./_perfil_oculto.json');

module.exports = async (req, res) => {
  const cookie = req.headers.cookie || '';
  const m = cookie.match(/(?:^|;\s*)unknow_auth=([^;]+)/);
  const token = m ? decodeURIComponent(m[1]) : '';
  if (!checkToken(token)) {
    res.status(401).json({ ok: false });
    return;
  }
  const slug = String(req.query?.slug || '').trim();
  if (!isHiddenSlug(slug) || slug !== pkg.slug) {
    res.status(404).json({ ok: false });
    return;
  }
  res.setHeader('Cache-Control', 'private, no-store');
  res.status(200).json({
    ok: true,
    v: pkg.v,
    kdf: pkg.kdf,
    hash: pkg.hash,
    iter: pkg.iter,
    salt: pkg.salt,
    iv: pkg.iv,
    ct: pkg.ct,
  });
};
