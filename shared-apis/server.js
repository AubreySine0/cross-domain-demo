const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// In-memory storage for demo
const anonymousIdStore = new Map();
const tokenStore = new Map();

// Store anonymousId with token
app.post('/api/store-identity', (req, res) => {
  const { anonymousId, userId } = req.body;
  const token = generateSecureToken();
  
  tokenStore.set(token, { anonymousId, userId, expires: Date.now() + 300000 }); // 5 min
  
  console.log(`Stored: ${anonymousId} with token: ${token}`);
  res.json({ token, success: true });
});

// Retrieve anonymousId by token
app.get('/api/get-identity/:token', (req, res) => {
  const { token } = req.params;
  const data = tokenStore.get(token);
  
  if (!data || data.expires < Date.now()) {
    return res.status(404).json({ error: 'Token expired or not found' });
  }
  
  // Invalidate token after use
  tokenStore.delete(token);
  
  console.log(`Retrieved: ${data.anonymousId} for token: ${token}`);
  res.json({ anonymousId: data.anonymousId, userId: data.userId });
});

function generateSecureToken() {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

app.listen(3003, () => {
  console.log('Shared API running on http://api.local:3003');
});