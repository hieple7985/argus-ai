"use client";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export interface ScanCreateResponse {
  scan_id: string;
  status: string;
}

export interface VulnerabilitySummary {
  critical: number;
  high: number;
  medium: number;
  low: number;
}

export interface Issue {
  id: number;
  severity: string;
  category: string;
  title: string;
  description: string;
  line_start: number;
  line_end: number;
  code_snippet: string;
  fix: string;
  explanation: string;
}

export interface ScanResult {
  scan_id: string;
  contract_name: string;
  scan_time: string;
  security_score: number;
  vulnerabilities: VulnerabilitySummary;
  issues: Issue[];
}

export async function scanContract(
  code: string,
  contractName?: string
): Promise<ScanCreateResponse> {
  const res = await fetch(`${API_BASE_URL}/api/v1/scan/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      code,
      contract_name: contractName,
    }),
  });

  if (!res.ok) {
    throw new Error(`Scan failed: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function getScanResult(scanId: string): Promise<ScanResult> {
  const res = await fetch(
    `${API_BASE_URL}/api/v1/results/${encodeURIComponent(scanId)}`,
    {
      method: "GET",
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to load scan result: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
