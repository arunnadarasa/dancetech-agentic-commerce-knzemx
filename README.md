# DanceTech Agentic Commerce Skill

This project implements an agentic commerce skill for verifying dance moves using USDC and x402 payments.

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a Privy wallet:
   ```bash
   node createWallet.js
   ```
   This requires `PRIVY_APP_ID` and `PRIVY_APP_SECRET` environment variables.

3. Set the `WALLET_ADDRESS` in your `.env` file to the address returned by the script.

4. Start the server:
   ```bash
   npm start
   ```

## Environment Variables

Create a `.env` file based on `.env.example` with the following variables:

- `MOLTBOOK_API_KEY`
- `PRIVY_APP_ID`
- `PRIVY_APP_SECRET`
- `WALLET_ADDRESS`
- `PORT` (default: 3000)
