import { apiRequest } from "./client";

export interface HealthResponse {
  status: "OK";
}

export function getHealth(signal?: AbortSignal) {
  return apiRequest<HealthResponse>("/api/health", { signal });
}

