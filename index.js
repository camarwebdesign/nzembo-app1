const path = require('path');
const express = require('express');

const PUBLIC_DIR = path.join(__dirname, 'public');
const PORT = process.env.PORT || 3000;
const app = express();

const APP_BASE_URL = (process.env.APP_URL || 'https://app.nzembo.net').replace(/\/+$/, '');
const ADMIN_BASE_URL = (process.env.ADMIN_URL || 'https://admin.nzembo.net').replace(/\/+$/, '');

// Redirections vers les applications autonomes app.nzembo.net et admin.nzembo.net
app.get(['/app', '/app/*'], (req, res) => {
  const suffix = req.originalUrl.replace(/^\/app/i, '') || '';
  return res.redirect(302, `${APP_BASE_URL}${suffix.startsWith('/') || !suffix ? suffix : '/' + suffix}`);
});

app.get('/invite/*', (req, res) => {
  return res.redirect(302, `${APP_BASE_URL}${req.originalUrl}`);
});

app.get(['/admin', '/admin/*'], (req, res) => {
  const suffix = req.originalUrl.replace(/^\/admin/i, '') || '';
  return res.redirect(302, `${ADMIN_BASE_URL}${suffix.startsWith('/') || !suffix ? suffix : '/' + suffix}`);
});

// Dossier dédié aux extraits audio de démonstration
app.use('/des extraits', express.static(path.join(__dirname, 'des extraits'), { index: false }));

// Compatibilité /public/*
app.use('/public', express.static(PUBLIC_DIR, { index: false }));

// Fichiers statiques de la Landing Page
app.use(express.static(PUBLIC_DIR, { index: false }));

app.get('/robots.txt', (_req, res) => {
  res.type('text/plain; charset=utf-8');
  return res.sendFile(path.join(PUBLIC_DIR, 'robots.txt'));
});

app.get('/sitemap.xml', (_req, res) => {
  res.type('application/xml; charset=utf-8');
  return res.sendFile(path.join(PUBLIC_DIR, 'sitemap.xml'));
});

app.get(['/confidentialite', '/confidentialite.html'], (_req, res) => {
  return res.sendFile(path.join(PUBLIC_DIR, 'confidentialite.html'));
});

app.get(['/conditions', '/conditions.html'], (_req, res) => {
  return res.sendFile(path.join(PUBLIC_DIR, 'conditions.html'));
});

app.get(['/offline', '/offline.html'], (_req, res) => {
  return res.sendFile(path.join(PUBLIC_DIR, 'offline.html'));
});

app.get(['/404', '/404.html'], (_req, res) => {
  return res.status(404).sendFile(path.join(PUBLIC_DIR, '404.html'));
});

// Point d'entrée principal
app.get('/', (_req, res) => {
  return res.sendFile(path.join(PUBLIC_DIR, 'landing.html'));
});

// Page 404 personnalisée Nzembo pour toute route inconnue
app.use((_req, res) => {
  return res.status(404).sendFile(path.join(PUBLIC_DIR, '404.html'));
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🌐 [Nzembo Landing - nzembo.net] Actif sur http://localhost:${PORT}`);
  });
}

module.exports = app;
