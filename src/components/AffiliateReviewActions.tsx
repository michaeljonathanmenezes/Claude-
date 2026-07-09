"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AffiliateReviewActions({ affiliateId }: { affiliateId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showReject, setShowReject] = useState(false);
  const [reason, setReason] = useState("");

  async function review(action: "APPROVE" | "REJECT") {
    setLoading(true);
    try {
      const res = await fetch("/api/affiliates/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ affiliateId, action, rejectionReason: reason }),
      });
      if (res.ok) {
        router.refresh();
      }
    } finally {
      setLoading(false);
      setShowReject(false);
    }
  }

  if (showReject) {
    return (
      <div className="flex flex-col gap-2">
        <input
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Motivo da rejeição (opcional)"
          className="rounded-lg border border-neutral-300 px-3 py-1 text-sm dark:border-neutral-700 dark:bg-neutral-900"
        />
        <div className="flex gap-2">
          <button
            onClick={() => review("REJECT")}
            disabled={loading}
            className="rounded-full bg-red-600 px-4 py-1 text-sm font-semibold text-white disabled:opacity-50"
          >
            Confirmar rejeição
          </button>
          <button
            onClick={() => setShowReject(false)}
            className="rounded-full border border-neutral-300 px-4 py-1 text-sm dark:border-neutral-700"
          >
            Cancelar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={() => review("APPROVE")}
        disabled={loading}
        className="rounded-full bg-emerald-600 px-4 py-1 text-sm font-semibold text-white disabled:opacity-50"
      >
        Aprovar
      </button>
      <button
        onClick={() => setShowReject(true)}
        disabled={loading}
        className="rounded-full bg-red-600 px-4 py-1 text-sm font-semibold text-white disabled:opacity-50"
      >
        Rejeitar
      </button>
    </div>
  );
}
