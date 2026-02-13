require('dotenv').config();
const https = require('https');

const PRIVY_APP_ID = process.env.PRIVY_APP_ID;
const PRIVY_APP_SECRET = process.env.PRIVY_APP_SECRET;

if (!PRIVY_APP_ID || !PRIVY_APP_SECRET) {
  console.error('PRIVY_APP_ID and PRIVY_APP_SECRET must be set in environment variables');
  process.exit(1);
}

const auth = Buffer.from(`${PRIVY_APP_ID}:${PRIVY_APP_SECRET}`).toString('base64');

const postData = JSON.stringify({
  chain_type: 'ethereum',
  policy: {
    version: 'v1',
    statements: [
      {
        action: 'eth_sendTransaction',
        chain: 'ethereum',
        conditions: [
          {
            operator: 'lte',
            value: '0.1',
            field: 'value'
          }
        ]
      }
    ]
  }
});

const options = {
  hostname: 'api.privy.io',
  port: 443,
  path: '/v1/wallets',
  method: 'POST',
  headers: {
    'Authorization': `Basic ${auth}`,
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

const req = https.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      if (response.address) {
        console.log(`Wallet created successfully. Address: ${response.address}`);
      } else {
        console.error('Failed to create wallet:', response);
      }
    } catch (err) {
      console.error('Error parsing response:', err.message);
    }
  });
});

req.on('error', (e) => {
  console.error('Request error:', e.message);
});

req.write(postData);
req.end();