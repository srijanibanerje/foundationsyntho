
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { z } from 'zod';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173'
}));

app.use(express.json({ limit: '1mb' }));

const schemas = {
  contact: z.object({
    fullName: z.string().min(2),
    email: z.string().email(),
    mobile: z.string().min(7),
    subject: z.string().min(2),
    message: z.string().min(5)
  }),

  volunteers: z.object({
    fullName: z.string().min(2),
    email: z.string().email(),
    mobile: z.string().min(7),
    city: z.string().min(1),
    state: z.string().min(1),
    interest: z.string().min(1),
    skills: z.string().optional(),
    reason: z.string().min(5)
  }),

  'donation-enquiries': z.object({
    fullName: z.string().min(2),
    email: z.string().email(),
    mobile: z.string().min(7),
    amount: z.string().min(1),
    purpose: z.string().min(1),
    message: z.string().optional()
  })
};

// API routes
app.post('/api/:type', async (req, res) => {
  const schema = schemas[req.params.type];

  if (!schema) {
    return res.status(404).json({ error: 'Unknown form endpoint' });
  }

  const parsed = schema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: 'Please check the submitted fields.',
      details: parsed.error.flatten()
    });
  }

  console.log(
    `Validated ${req.params.type} submission received at ${new Date().toISOString()}`
  );

  return res.status(202).json({
    message: 'Form validated by the API, but not saved yet. Connect a database and notification provider to complete submission handling.'
  });
});

// Health API
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Serve React build files
const distPath = path.resolve(__dirname, '../dist');

app.use(express.static(distPath));

// React Router fallback
app.get(/.*/, (req, res, next) => {
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) next(err);
  });
});

// Start server
const port = process.env.PORT || 4000;

app.listen(port, '0.0.0.0', () => {
  console.log(`Server running on port ${port}`);
});
