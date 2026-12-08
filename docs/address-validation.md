---
sidebar_position: 3
title: Address and Memo Validation
---

# Multi-Chain Address and Memo Validation

Validate address formats and destination-tag requirements before sending cross-chain transfers:

- **EVM chains**: `0x` + 40 hex chars (EIP-55 checksum)
- **Bitcoin**: `bc1` (Bech32/Bech32m) or `1`/`3` (Base58Check)
- **XRP / Stellar / TON**: Always verify whether a Destination Tag or Memo is required by the receiving platform.

See the [VeerSwap Wrong-Network Guide](https://veerswap.com/guides/wrong-network) for full details.
