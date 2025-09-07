# PiggySats

Bitcoin savings platform, built on [Citrea](https://citrea.xyz)

## Components
- **Smart Contracts** → Solidity, Foundry
- **Frontend** → React, RainbowKit, Wagmi

## Prerequisites

- Node.js
- pnpm for the frontend
- Foundry (forge, cast, anvil) for contracts
  - Install: `curl -L https://foundry.paradigm.xyz | bash && foundryup`
- A browser wallet (MetaMask, Rabby, or WalletConnect-compatible)

## Quickstart

### Contracts
Build and deploy the contracts with the following commands, note you will need testnet cBTC which can be source at the Citrea testnet [faucet](https://citrea.xyz/faucet):

```bash
cd contracts
forge install
forge build
forge script script/Deploy.s.sol:Deploy --rpc-url https://rpc.testnet.citrea.xyz --broadcast
```
If you just want to simulate the deployment without actually deploying you can just remove the `--broadcast` flag.

### Frontend
To build and launch the frontend locally for testing the following commands should be used:
```bash
cd frontend
pnpm install
pnpm dev
```

NOTE: the frontend will not show any data until you add the correct contract addresses to frontend/config/contracts.ts

The output from `pnpm dev` will instruct you on where to access the frontend.