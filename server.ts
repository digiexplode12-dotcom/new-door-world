import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {
  handleMediaAuth,
  handleMediaLibrary,
  handleMediaPresign,
  handleMediaStream,
  handleMediaVerify,
} from './server/mediaHandlers.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  // R2 Media Upload & Library API Routes
  app.all('/api/media/auth', (req, res) => {
    void handleMediaAuth(req, res);
  });
  app.all('/api/media/presign', (req, res) => {
    void handleMediaPresign(req, res);
  });
  app.all('/api/media/verify', (req, res) => {
    void handleMediaVerify(req, res);
  });
  app.all('/api/media/library', (req, res) => {
    void handleMediaLibrary(req, res);
  });
  app.all('/api/media/stream', (req, res) => {
    void handleMediaStream(req, res);
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DoorsWorld server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
