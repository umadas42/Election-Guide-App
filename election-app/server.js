import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware to parse JSON bodies
app.use(express.json());

// Cloud Logging Endpoint
// Anything logged here will be printed to stdout, which Cloud Run captures for Cloud Logging.
app.post('/api/log', (req, res) => {
  const { level, message, metadata } = req.body;

  const logEntry = {
    severity: level || 'INFO',
    message: message,
    ...metadata,
    component: 'frontend-client',
    timestamp: new Date().toISOString()
  };

  // Printing to stdout/stderr is the standard way to send logs to Google Cloud Logging on Cloud Run
  if (level === 'ERROR' || level === 'CRITICAL') {
    console.error(JSON.stringify(logEntry));
  } else {
    console.log(JSON.stringify(logEntry));
  }

  res.status(204).send();
});

// Serve static files from the 'dist' directory
app.use(express.static(path.join(__dirname, 'dist')));

// Handle SPA routing: return index.html for all non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`[BOOTSTRAP] Server is listening on port ${PORT}`);
  console.log(`[BOOTSTRAP] Serving static assets from: ${path.join(__dirname, 'dist')}`);
});

server.on('error', (err) => {
  console.error('Server error:', err);
});
