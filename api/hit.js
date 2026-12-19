// Compteur de visites Kalbas : ajoute la ville et le pays (déduits par Vercel de l'adresse IP,
// qui n'est ni transmise ni conservée), puis enregistre la visite dans Supabase.
const URL_ = 'https://zzmjuvggqgxohhuctyie.supabase.co/rest/v1/page_views';
const KEY = 'sb_publishable_N-6G7b-oYGbx6ly-ofa4AQ_3qDAAacs';
const S = (v, n) => (typeof v === 'string' && v ? v.slice(0, n) : null);
const dec = v => { try { return v ? decodeURIComponent(v) : null; } catch (e) { return v || null; } };

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.statusCode = 405; return res.end(); }
  try {
    let b = req.body;
    if (typeof b === 'string') b = JSON.parse(b);
    if (!b || typeof b !== 'object') b = {};
    const h = req.headers;
    const row = {
      site: ['vitrine', 'vitrine-en', 'commande'].includes(b.site) ? b.site : null,
      event: ['view', 'order', 'resa'].includes(b.event) ? b.event : 'view',
      path: S(b.path, 200), source: S(b.source, 40), ref_host: S(b.ref_host, 120),
      device: ['mobile', 'tablette', 'ordinateur'].includes(b.device) ? b.device : null,
      lang: S(b.lang, 12), tz: S(b.tz, 60), sid: S(b.sid, 40),
      city: S(dec(h['x-vercel-ip-city']), 80),
      region: S(dec(h['x-vercel-ip-country-region']), 80),
      country: S(h['x-vercel-ip-country'], 2),
    };
    if (!row.site) { res.statusCode = 400; return res.end(); }
    await fetch(URL_, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(row) });
  } catch (e) {}
  res.statusCode = 204; res.end();
};
