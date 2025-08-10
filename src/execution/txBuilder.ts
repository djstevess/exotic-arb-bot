import { Connection, VersionedMessage, VersionedTransaction } from "@solana/web3.js";

/**
 * Build a VersionedTransaction and get a reliable network fee quote.
 * Uses getFeeForMessage (correct modern API).
 */
export async function buildAndPriceTx(
  connection: Connection,
  message: VersionedMessage
) {
  const res = await connection.getFeeForMessage(message, "confirmed");
  const feeLamports = res.value;
  if (feeLamports == null) throw new Error("Unable to price transaction fee");

  const tx = new VersionedTransaction(message);
  return { tx, feeLamports: BigInt(feeLamports) };
}