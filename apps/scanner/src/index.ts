import "dotenv/config";

const intervalMs = Number(process.env.SCANNER_POLL_INTERVAL_MS ?? 15_000);
const dryRun = process.env.SCANNER_DRY_RUN !== "false";

console.log("[MINT scanner] starting", {
  intervalMs,
  dryRun,
  liveExecutionEnabled: false
});

async function scanCycle() {
  // Provider integration is intentionally a separate next step.
  // Do not invent token data when credentials or provider access are absent.
  console.log("[MINT scanner] scan cycle", {
    at: new Date().toISOString(),
    providerConfigured: Boolean(process.env.HELIUS_API_KEY || process.env.SOLANA_RPC_URL),
    status: "provider-adapter-pending"
  });
}

await scanCycle();
setInterval(() => void scanCycle().catch((error: unknown) => {
  console.error("[MINT scanner] cycle failed", error);
}), intervalMs);
