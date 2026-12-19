import { chromium } from '@playwright/test';
import { profile } from '../src/lib/data/profile.ts';
import { experience } from '../src/lib/data/experience.ts';
import { featuredProjects } from '../src/lib/data/projects.ts';
import { projectCopy } from '../src/lib/data/projectCopy.ts';
import { socials } from '../src/lib/data/socials.ts';

const escapeHtml = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function buildHtml(lang) {
  const id = lang === 'id';
  const { university, smk } = profile.education;
  const summary = id
    ? `Pengembang web dan mobile dengan pengalaman ${profile.experienceYears} tahun dan ${profile.productionApps} aplikasi yang telah dirilis untuk perusahaan dan instansi pemerintah. Di Traspac, saya dipromosikan menjadi Team Lead dan memimpin tim beranggotakan ${profile.teamSize} orang dalam 3–5 proyek sekaligus.`
    : `Full Stack Developer with ${profile.experienceYears} years of experience delivering ${profile.productionApps} web and mobile applications for businesses and government agencies. Promoted to Team Lead at Traspac, leading a team of ${profile.teamSize} across 3–5 concurrent projects.`;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>Ryan Prayoga | ${profile.role} | ${lang.toUpperCase()}</title>
<style>
@page { size:A4; margin:13mm 16mm }
*{margin:0;padding:0}
body{font:10pt/1.32 Arial,sans-serif;color:#202a35}
a{color:#194a73;text-decoration:none}
header{text-align:center;font-size:9pt;line-height:1.42}
h1{font-size:20pt;line-height:1.1;letter-spacing:.4pt}
header strong{font-size:12pt}
h2{font-size:11pt;text-transform:uppercase;letter-spacing:.6pt;color:#1f3a5f;border-bottom:1px solid;margin:10pt 0 4pt;padding-bottom:2pt}
h3{font-size:10.5pt;margin-top:6pt}
small{font-size:9pt;color:#445469}
ul{padding-left:14pt;margin-top:2pt}
li{margin-bottom:2pt}
article{break-inside:avoid}
.project{margin-bottom:4pt}
</style></head><body>
<header><h1>${profile.name}</h1><strong>${escapeHtml(profile.role)}</strong><br>
Tangerang, Indonesia &nbsp; | &nbsp; <a href="tel:+6283878727519">+62 838 7872 7519</a> &nbsp; | &nbsp; <a href="${socials[0].url}">${socials[0].label}</a><br>
<a href="https://ryanprayoga.dev">ryanprayoga.dev</a> &nbsp; | &nbsp; ${socials
    .slice(1)
    .map((s) => `<a href="${s.url}">${s.url.replace('https://', '')}</a>`)
    .join(' &nbsp; | &nbsp; ')}</header>
<h2>${id ? 'Profil' : 'Summary'}</h2><p>${summary}</p>
<h2>${id ? 'Keahlian teknis' : 'Technical skills'}</h2>
<p>Go, TypeScript, JavaScript, SvelteKit, PHP, Laravel, Flutter, Tailwind CSS, Rust, Tauri, SwiftUI<br>PostgreSQL, Redis, Docker, Linux, Caddy, Nginx, GitHub Actions, GitLab CI, WebSocket, gRPC</p>
<h2>${id ? 'Pengalaman kerja' : 'Professional experience'}</h2>
${experience[lang].map((role) => `<article><h3>${escapeHtml(role.title)} · ${role.company}</h3><small>${role.location} &nbsp; | &nbsp; ${role.period}</small><ul>${role.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul></article>`).join('')}
<h2>${id ? 'Proyek pilihan' : 'Selected projects'}</h2>
${featuredProjects.map((p) => `<p class="project"><a href="https://ryanprayoga.dev/work/${p.slug}"><b>${p.name}</b></a> — ${escapeHtml(projectCopy[lang][p.slug].summary)}</p>`).join('')}
<h2>${id ? 'Pendidikan dan bahasa' : 'Education and languages'}</h2>
<p><b>${id ? university.program : 'Informatics Engineering (undergraduate)'}</b> · ${university.school} · ${university.note[lang]}</p>
<p><b>${id ? smk.program : 'Software Engineering'}</b> · ${smk.school} · ${smk.note}</p>
<p>${id ? 'Bahasa Indonesia (bahasa ibu) · Bahasa Inggris (percakapan)' : 'Indonesian (native) · English (conversational)'}</p></body></html>`;
}
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const lang of ['en', 'id']) {
    await page.setContent(buildHtml(lang));
    await page.pdf({ path: `static/cv/cv-${lang}.pdf`, preferCSSPageSize: true, printBackground: true, tagged: true });
  }
} finally {
  await browser.close();
}
