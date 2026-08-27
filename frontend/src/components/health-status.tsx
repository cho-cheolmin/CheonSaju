"use client";

import { useEffect, useState } from "react";
import { getHealth } from "@/lib/api/health";

export function HealthStatus() {
  const [status, setStatus] = useState("확인 중");

  useEffect(() => {
    const controller = new AbortController();

    getHealth(controller.signal)
      .then((response) => setStatus(response.status === "OK" ? "연결됨" : "확인 필요"))
      .catch((error: unknown) => {
        if (error instanceof Error && error.name !== "AbortError") {
          setStatus("연결 안 됨");
        }
      });

    return () => controller.abort();
  }, []);

  return <p className="mt-8 text-sm text-stone-500">API 상태: {status}</p>;
}

