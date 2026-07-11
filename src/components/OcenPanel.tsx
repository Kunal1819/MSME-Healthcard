import { useState } from "react";
import { Copy, Check } from "lucide-react";
import type { Assessment } from "../lib/types";
import { toOcenPayload } from "../lib/ocen";

export function OcenPanel({ a }: { a: Assessment }) {
  const [copied, setCopied] = useState(false);
  const payload = toOcenPayload(a);
  const json = JSON.stringify(payload, null, 2);

  const copy = async () => {
    await navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="border border-border rounded-xl bg-white p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="font-display font-semibold text-[15px]">OCEN Payload</p>
        <button
          onClick={copy}
          className="text-xs flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-border hover:bg-muted-bg transition-colors"
        >
          {copied ? <Check size={13} className="text-accent" /> : <Copy size={13} />}
          {copied ? "Copied" : "Copy JSON"}
        </button>
      </div>
      <pre className="text-[11px] font-mono bg-ink text-[#D6E4E0] rounded-lg p-4 overflow-auto max-h-72">
        {json}
      </pre>
    </div>
  );
}
