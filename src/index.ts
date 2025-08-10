import "dotenv/config";
import pino from "pino";
import { Connection } from "@solana/web3.js";
import { CONFIG } from "./config.js";

const log = pino({ level: process.env.LOG_LEVEL ?? "info" });

async function main() {
  if (!CONFIG.rpcUrl) {
    throw new Error("RPC_URL is required. Set it in your .env file.");
  }
  const connection = new Connection(CONFIG.rpcUrl, { commitment: "confirmed" });
  const version = await connection.getVersion().catch(() => ({ "solana-core": "unknown" }));
  log.info({ version }, "Starting scanner (paper mode)…");

  // Next steps:
  // 1) Load pools (Orca + Raydium)
  // 2) Build routes
  // 3) Quote and evaluate edges
  // 4) Dry-run execution checks
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});