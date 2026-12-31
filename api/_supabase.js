const env = () => ({
  url: process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL,
  anon: process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || process.env.anon_public,
  service: process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY
});

export function json(res, status, body) {
  res.setHeader('Cache-Control', 'no-store');
  return res.status(status).json(body);
}

async function authenticatedContext(req, res) {
  const { url, anon, service } = env();
  if (!url || !anon || !service) {
    json(res, 503, { error: 'Account service is not configured.' });
    return null;
  }
  const authorization = req.headers.authorization || '';
  if (!authorization.startsWith('Bearer ')) {
    json(res, 401, { error: 'Sign in required.' });
    return null;
  }
  const response = await fetch(`${url}/auth/v1/user`, { headers: { apikey: anon, authorization } });
  if (!response.ok) {
    json(res, 401, { error: 'Invalid or expired session.' });
    return null;
  }
  return { url, service, user: await response.json() };
}

function blockPreviewWrite(req, res) {
  const method = String(req.method || 'GET').toUpperCase();
  const readOnlyPreviewRpc = method === 'POST' && ['rpc/admin_list_deposits', 'rpc/admin_site_visit_stats', 'rpc/admin_site_visit_countries'].includes(String(path).split('?')[0]);
  if (process.env.VERCEL_ENV === 'preview' && !['GET', 'HEAD', 'OPTIONS'].includes(method) && !readOnlyPreviewRpc) {
    json(res, 403, { error: 'This Vercel Preview is read-only. Purchases, deposits and account changes are disabled until an isolated test database is connected.' });
    return true;
  }
  return false;
}

export async function requireUser(req, res) {
  if (blockPreviewWrite(req, res)) return null;
  return authenticatedContext(req, res);
}

export async function requireAdmin(req, res) {
  if (blockPreviewWrite(req, res)) return null;
  const ctx = await authenticatedContext(req, res);
  if (!ctx) return null;
  const configured = String(process.env.ADMIN_EMAILS || process.env.ADMIN_EMAIL || '')
    .split(',')
    .map(value => value.trim().toLowerCase())
    .filter(Boolean);
  const ownerEmails = new Set([
    ...configured,
    'k_evaai@icloud.com',
    'marufkhannew01@gmail.com'
  ]);
  if (!ownerEmails.size) {
    json(res, 503, { error: 'Admin service is not configured.' });
    return null;
  }
  const email = String(ctx.user.email || '').trim().toLowerCase();
  if (!ownerEmails.has(email)) {
    json(res, 403, { error: 'Admin access denied.' });
    return null;
  }
  return ctx;
}

export async function serviceRequest(ctx, path, options = {}) {
  const method = String(options.method || 'GET').toUpperCase();
  if (process.env.VERCEL_ENV === 'preview' && !['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    return new Response(JSON.stringify({ message: 'Preview environment is read-only.' }), { status: 403, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
  }
  return fetch(`${ctx.url}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: ctx.service,
      authorization: `Bearer ${ctx.service}`,
      'content-type': 'application/json',
      ...(options.headers || {})
    }
  });
}
