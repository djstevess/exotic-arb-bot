export type EvalInput = {
  inAmount: bigint;              // in smallest units
  outAmountMin: bigint;          // after slippage guard
  txFeeLamports: bigint;         // from getFeeForMessage
  priorityFeeLamports: bigint;   // configurable/estimated
  jitoFeeLamports?: bigint;      // optional bundle fee
  decimalsIn: number;
  decimalsOut: number;
};

export function netEdgeBps(e: EvalInput) {
  const inFloat = Number(e.inAmount) / 10 ** e.decimalsIn;
  const outFloat = Number(e.outAmountMin) / 10 ** e.decimalsOut;
  const grossRatio = outFloat / inFloat;
  const grossBps = (grossRatio - 1) * 10_000;

  // Fees in SOL (lamports). For MVP, just surface them; conversion into % of notional
  // will be handled when we integrate price oracles per route.
  const totalLamports = e.txFeeLamports + e.priorityFeeLamports + BigInt(e.jitoFeeLamports ?? 0n);

  return { grossBps, totalLamports };
}