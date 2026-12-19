// Run on loopback behind a same-origin reverse proxy. No public reporting endpoint.
import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { servicePages } from '../src/lib/data/services.ts';
import { featuredProjects } from '../src/lib/data/projects.ts';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
const dbFile = process.env.STATS_DB || '.stats/counts.sqlite';
mkdirSync(dirname(dbFile), { recursive: true, mode: 0o700 });
const db = new DatabaseSync(dbFile);
db.exec(
  `CREATE TABLE IF NOT EXISTS counters(day TEXT,event TEXT,source TEXT,section TEXT,destination TEXT,n INTEGER,PRIMARY KEY(day,event,source,section,destination))`,
);
const increment = db.prepare(
  `INSERT INTO counters VALUES(date('now','+7 hours'),?,?,?,?,1) ON CONFLICT DO UPDATE SET n=n+1`,
);
const projects = featuredProjects.map((p) => p.slug);
const services = servicePages.map((s) => s.slug);
const work = ['/leadership', ...projects.map((p) => '/work/' + p)];
const pages = services.map((s) => '/freelance/' + s);
const paths = ['/', '/freelance', '/notes/qris', ...work, ...pages];
const sections = [
  'main',
  'nav',
  'header',
  'footer',
  'contact',
  'services',
  'showcase',
  'work',
  'experience',
  'faq',
  'why-us',
  'handover',
  'process',
  'education',
  'skills',
];
const allowed = new Map([
  [
    'page_view',
    ['direct', 'internal', 'referral', 'google', 'linkedin', 'instagram', 'github', 'facebook', 'bing', 'whatsapp'],
  ],
  ['gallery_open', projects],
  ['cv_download', ['/cv/cv-en.pdf', '/cv/cv-id.pdf']],
  ['linkedin_click', ['']],
  ['email_click', ['']],
  ['case_study_open', work],
  ['service_open', pages],
  ['whatsapp_click', ['', ...services, ...projects]],
]);
const [mode = 'serve', arg, service = 'general'] = process.argv.slice(2);
if (mode === 'report') {
  const days = Number(arg || 30);
  if (!Number.isInteger(days) || days < 1 || days > 3650) throw Error('Use 1–3650 days');
  console.table(
    db
      .prepare(
        "SELECT event,source,section,destination,sum(n) AS total FROM counters WHERE day >= date('now','+7 hours',?) GROUP BY event,source,section,destination ORDER BY event,total DESC",
      )
      .all('-' + (days - 1) + ' days'),
  );
} else if (mode === 'lead') {
  if (!['chat', 'proposal', 'won'].includes(arg) || !['general', ...services].includes(service))
    throw Error('Use chat, proposal or won with an optional service slug');
  increment.run(arg, '/freelance', 'manual', service);
} else if (mode === 'serve') {
  const origins = (process.env.STATS_ORIGINS || 'http://127.0.0.1:5173').split(',');
  const port = Number(process.env.STATS_PORT || 8196);
  createServer(async (req, res) => {
    function finish(status) {
      res.writeHead(status);
      res.end();
    }
    if (req.method !== 'POST' || req.url !== '/_stats') return finish(404);
    if (!origins.includes(req.headers.origin) || req.headers['content-type'] !== 'application/json') return finish(403);
    let body = '';
    try {
      for await (const chunk of req) {
        if (body.length + chunk.length > 512) return finish(413);
        body += chunk;
      }
      const { event, source, section, destination } = JSON.parse(body);
      if (!allowed.get(event)?.includes(destination) || !paths.includes(source) || !sections.includes(section))
        return finish(400);
      increment.run(event, source, section, destination);
      finish(204);
    } catch (err) {
      finish(err instanceof SyntaxError || err instanceof TypeError ? 400 : 500);
    }
  }).listen(port, '127.0.0.1', () => console.log('Statistics ready on loopback', port));
} else throw Error('Use serve, report or lead');
