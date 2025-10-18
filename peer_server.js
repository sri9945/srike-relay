
// SRIKE PeerJS Relay Server with TURN/STUN support
// Run: npm init -y && npm install express peer && node peer_server.js

const express = require('express');
const { ExpressPeerServer } = require('peer');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 443;

// Optional HTTPS setup (commented out for HTTP)
// const options = {
//   key: fs.readFileSync('key.pem'),
//   cert: fs.readFileSync('cert.pem')
// };

// HTTP server (for testing); switch to HTTPS in production
const server = app.listen(PORT, () => console.log('✅ PeerServer running on port ' + PORT));

const peerServer = ExpressPeerServer(server, {
  path: '/srike',
  allow_discovery: true,
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'turn:openrelay.metered.ca:80', username: 'openrelayproject', credential: 'openrelayproject' },
      { urls: 'turn:openrelay.metered.ca:443', username: 'openrelayproject', credential: 'openrelayproject' },
      { urls: 'turn:openrelay.metered.ca:443?transport=tcp', username: 'openrelayproject', credential: 'openrelayproject' }
    ]
  }
});

app.use('/srike', peerServer);
app.get('/', (req, res) => res.send('🌐 SRIKE PeerJS Relay Server is online.'));

