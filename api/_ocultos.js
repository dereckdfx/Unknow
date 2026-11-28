const HIDDEN_SLUGS = Object.freeze(['rebollar-carranza-dereck-josue']);
const HIDDEN = new Set(HIDDEN_SLUGS);

function isHiddenSlug(slug) {
  return HIDDEN.has(String(slug || ''));
}

function scrubEscuela(data) {
  const d = JSON.parse(JSON.stringify(data));
  const keep = (p) => p && !isHiddenSlug(p.slug);
  const clean = (p) => {
    if (Array.isArray(p.amigos)) p.amigos = p.amigos.filter((s) => !isHiddenSlug(s));
    if (Array.isArray(p.familia)) p.familia = p.familia.filter((f) => f && !isHiddenSlug(f.slug));
    if (p.hijo_slug && isHiddenSlug(p.hijo_slug)) p.hijo_slug = '';
    return p;
  };
  for (const key of ['sin_clasificar', 'maestros', 'orientadores', 'directores', 'familiares']) {
    d[key] = (d[key] || []).filter(keep).map(clean);
  }
  d.estudiantes_por_grado = d.estudiantes_por_grado || {};
  for (const g of Object.keys(d.estudiantes_por_grado)) {
    d.estudiantes_por_grado[g] = (d.estudiantes_por_grado[g] || []).filter(keep).map(clean);
  }
  return d;
}

module.exports = { HIDDEN_SLUGS, isHiddenSlug, scrubEscuela };
