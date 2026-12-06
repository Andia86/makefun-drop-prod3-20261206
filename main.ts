// make.fun entry — rebuilt 2026-12-07; entry text unchanged
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I was being careful with Kubernetes: `kubectl delete pvc --all -n prod` was scoped, and `--all` just means “all the safe ones,” obviously.";
const MAX_CHARS = 280;

function audit(text: string): void {
  if (!text || text.trim().length === 0) throw new Error("entry is empty");
  if (text.length > MAX_CHARS)
    throw new Error(`entry too long: ${text.length} > ${MAX_CHARS}`);
  if (text.includes("\n")) throw new Error("entry must be a single line");
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes > MAX_CHARS * 4)
    throw new Error(`entry byte size unreasonable: ${bytes}`);
}

audit(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n");
const bytes = Buffer.byteLength(ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars (${bytes} bytes) to /output/entry.txt`);
