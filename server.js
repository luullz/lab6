const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API endpoints for testing
app.get('/api/users', (req, res) => {
  res.json([
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' }
  ]);
});

app.post('/api/users', (req, res) => {
  const newUser = { id: Date.now(), ...req.body };
  res.status(201).json(newUser);
});

app.get('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  if (userId === 1) {
    res.json({ id: 1, name: 'John Doe' });
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// Root endpoint
app.get('/', (req, res) => {
  res.send('Server is running!');
});

let server;

function startServer(callback) {
  if (server) return server;
  server = app.listen(port, () => {
    console.log(`Server running on port ${port}`);
    if (callback) callback();
  });
  return server;
}

function stopServer() {
  if (server) {
    server.close();
    server = null;
  }
}

module.exports = { app, startServer, stopServer };

if (require.main === module) {
  startServer();
}