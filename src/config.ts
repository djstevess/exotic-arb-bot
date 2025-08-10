export const CONFIG = {
  rpcUrl: process.env.RPC_URL || "",
  keypairPath: process.env.KEYPAIR ?? "",
  minNetEdgeBps: Number(process.env.MIN_NET_EDGE_BPS ?? 30), // 0.30%
  maxSlippageBps: Number(process.env.MAX_SLIPPAGE_BPS ?? 20),
  priorityFeeMicrolamports: Number(process.env.PRIORITY_FEE ?? 0),
  maxHops: 3,
  quoteAmountBase: process.env.QUOTE_AMOUNT ?? "100",
  baseMint: "So11111111111111111111111111111111111111112", // SOL
  stableMints: [
    "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v" // USDC
  ]
} as const;