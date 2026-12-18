// Selah Ridge Worker: static assets, legacy redirects, contact form.
import { EmailMessage } from 'cloudflare:email';
const REDIRECTS = { '/home': '/' };
const esc = s => String(s ?? '').replace(/[\r\n]+/g, ' ').slice(0, 4000);

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.hostname === 'selahridgecarehome.com') { url.hostname = 'www.selahridgecarehome.com'; return Response.redirect(url, 301); }
    const p = url.pathname.replace(/\/+$/, '') || '/';
    if (REDIRECTS[p]) return Response.redirect(new URL(REDIRECTS[p], url), 301);
    if (p === '/api/contact') return contact(req, env);
    return env.ASSETS.fetch(req);
  },
};

async function contact(req, env) {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const fd = await req.formData();
  if (fd.get('company')) return new Response('ok'); // honeypot
  const d = Object.fromEntries(['first_name', 'last_name', 'email', 'message'].map(k => [k, esc(fd.get(k)).trim()]));
  if (!d.first_name || !d.last_name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email) || !d.message) return new Response('Missing fields', { status: 400 });
  if (!env.MAILER || !env.FROM || !env.TO) return new Response('Mail not configured', { status: 503 });
  const body = `New message from selahridgecarehome.com\n\nName: ${d.first_name} ${d.last_name}\nEmail: ${d.email}\n\n${d.message}\n`;
  const raw = [`From: Selah Ridge Website <${env.FROM}>`, `To: ${env.TO}`, `Reply-To: ${d.email}`,
    `Subject: Website message from ${d.first_name} ${d.last_name}`, `Message-ID: <${crypto.randomUUID()}@selahridgecarehome.com>`,
    `Date: ${new Date().toUTCString()}`, 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=utf-8', '', body].join('\r\n');
  await env.MAILER.send(new EmailMessage(env.FROM, env.TO, raw));
  return new Response('ok');
}
