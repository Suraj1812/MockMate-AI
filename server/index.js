import express from 'express';
import cors from 'cors';
import compression from 'compression';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const isProduction = process.env.NODE_ENV === 'production';

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(
  helmet({
    contentSecurityPolicy: false
  })
);
app.use(compression());
app.use(
  '/api',
  rateLimit({
    windowMs: 60 * 1000,
    limit: 240,
    standardHeaders: 'draft-7',
    legacyHeaders: false
  })
);
app.use(express.json({ limit: '4mb' }));
app.use(
  cors({
    origin: isProduction ? false : true
  })
);

function asyncRoute(handler) {
  return async (req, res, next) => {
    try {
      await handler(req, res, next);
    } catch (error) {
      next(error);
    }
  };
}

app.get('/api/health', asyncRoute(async (_req, res) => {
  res.json({
    ok: true,
    service: 'Mock Interview Helper',
    mode: 'single-screen-local-answer-coach',
    time: new Date().toISOString()
  });
}));

const distDir = path.resolve(__dirname, '..', 'client', 'dist');
if (isProduction && fs.existsSync(distDir)) {
  app.use(express.static(distDir, { maxAge: '1y', index: false }));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.use((req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ message: 'API route not found.' });
  }
  res.status(404).send('Build the client with npm run build, then start the server.');
});

app.use((error, _req, res, _next) => {
  const status = Number(error.status || 500);
  const message = status >= 500 ? 'Something went wrong.' : error.message;
  if (status >= 500) {
    console.error(error);
  }
  res.status(status).json({ message });
});

const port = Number(process.env.PORT || 4000);
app.listen(port, '0.0.0.0', () => {
  console.log(`Mock Interview Helper running on 0.0.0.0:${port}`);
});
