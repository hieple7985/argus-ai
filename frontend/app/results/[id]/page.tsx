"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Download,
  Award,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { getScanResult, ScanResult as ApiScanResult } from "@/lib/api";

type UiVulnerabilitySummary = {
  critical: number;
  high: number;
  medium: number;
  low: number;
};

type UiIssue = {
  id: number;
  severity: string;
  category: string;
  title: string;
  description: string;
  lineStart: number;
  lineEnd: number;
  codeSnippet: string;
  fix: string;
  explanation: string;
};

type UiResult = {
  contractName: string;
  scanTime: string;
  securityScore: number;
  vulnerabilities: UiVulnerabilitySummary;
  issues: UiIssue[];
};

export default function ResultsPage({ params }: { params: { id: string } }) {
  const [showFix, setShowFix] = useState<number | null>(null);
  const [result, setResult] = useState<UiResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        setLoading(true);
        const apiResult: ApiScanResult = await getScanResult(params.id);
        const uiResult: UiResult = {
          contractName: apiResult.contract_name,
          scanTime: new Date(apiResult.scan_time).toLocaleString(),
          securityScore: apiResult.security_score,
          vulnerabilities: apiResult.vulnerabilities,
          issues: apiResult.issues.map((issue) => ({
            id: issue.id,
            severity: issue.severity,
            category: issue.category,
            title: issue.title,
            description: issue.description,
            lineStart: issue.line_start,
            lineEnd: issue.line_end,
            codeSnippet: issue.code_snippet,
            fix: issue.fix,
            explanation: issue.explanation,
          })),
        };
        setResult(uiResult);
        setError(null);
      } catch (err: any) {
        console.error("Failed to load scan result", err);
        setError(err?.message || "Failed to load scan result");
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [params.id]);

  const getScoreColor = (score: number) => {
    if (score >= 90) return "#22c55e";
    if (score >= 80) return "#4ade80";
    if (score >= 70) return "#eab308";
    return "#ef4444";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 90) return "Excellent";
    if (score >= 80) return "Good";
    if (score >= 70) return "Fair";
    return "Poor";
  };

  const getSeverityIcon = (severity: string) => {
    const color =
      severity === "critical"
        ? "#ef4444"
        : severity === "high"
        ? "#f97316"
        : severity === "medium"
        ? "#eab308"
        : "#22c55e";

    switch (severity) {
      case "critical":
        return <AlertCircle style={{ width: 20, height: 20, color }} />;
      case "high":
        return <AlertTriangle style={{ width: 20, height: 20, color }} />;
      case "medium":
        return <AlertTriangle style={{ width: 20, height: 20, color }} />;
      case "low":
        return <CheckCircle2 style={{ width: 20, height: 20, color }} />;
      default:
        return null;
    }
  };

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case "critical":
        return {
          border: "1px solid rgba(248, 113, 113, 0.4)",
          backgroundColor: "rgba(248, 113, 113, 0.06)",
        };
      case "high":
        return {
          border: "1px solid rgba(249, 115, 22, 0.4)",
          backgroundColor: "rgba(249, 115, 22, 0.06)",
        };
      case "medium":
        return {
          border: "1px solid rgba(234, 179, 8, 0.4)",
          backgroundColor: "rgba(234, 179, 8, 0.06)",
        };
      case "low":
        return {
          border: "1px solid rgba(34, 197, 94, 0.4)",
          backgroundColor: "rgba(34, 197, 94, 0.06)",
        };
      default:
        return {
          border: "1px solid rgba(148, 163, 184, 0.3)",
          backgroundColor: "rgba(15, 23, 42, 0.6)",
        };
    }
  };

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          padding: "48px 24px",
          background: "linear-gradient(to bottom, #0f172a, #1e293b)",
        }}
      >
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <p>Loading scan result...</p>
        </div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div
        style={{
          minHeight: "100vh",
          padding: "48px 24px",
          background: "linear-gradient(to bottom, #0f172a, #1e293b)",
        }}
      >
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <Link
            href="/scan"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "#a855f7",
              marginBottom: 16,
              textDecoration: "none",
              fontSize: 14,
            }}
          >
            <ArrowLeft style={{ width: 16, height: 16 }} />
            <span>Back to Scan</span>
          </Link>
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
            Failed to load scan result
          </h1>
          <p style={{ color: "#94a3b8" }}>{error || "Unknown error"}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "48px 24px",
        background: "linear-gradient(to bottom, #0f172a, #1e293b)",
      }}
    >
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <Link
            href="/scan"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "#a855f7",
              marginBottom: 16,
              textDecoration: "none",
              fontSize: 14,
            }}
          >
            <ArrowLeft style={{ width: 16, height: 16 }} />
            <span>Back to Scan</span>
          </Link>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>{result.contractName}</h1>
              <p style={{ color: "#94a3b8" }}>Scanned {result.scanTime}</p>
            </div>
          </div>
        </div>

        {/* Security Score */}
        <div
          style={{
            backgroundColor: "#020617",
            border: "1px solid #1f2937",
            borderRadius: 16,
            padding: 32,
            marginBottom: 32,
          }}
        >
          <div className="text-center">
            <div
              style={{
                fontSize: 48,
                fontWeight: 700,
                marginBottom: 8,
                color: getScoreColor(result.securityScore),
              }}
            >
              {result.securityScore}/100
            </div>
            <div style={{ fontSize: 18, color: "#94a3b8", marginBottom: 16 }}>
              {getScoreLabel(result.securityScore)} security posture
            </div>
            <div
              style={{
                maxWidth: 320,
                margin: "0 auto",
                backgroundColor: "#020617",
                borderRadius: 999,
                height: 12,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${result.securityScore}%`,
                  backgroundColor: getScoreColor(result.securityScore),
                  transition: "width 0.3s ease",
                }}
              />
            </div>
          </div>
        </div>

        {/* Vulnerability Summary */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 16,
            marginBottom: 32,
          }}
        >
          <VulnCard severity="critical" count={result.vulnerabilities.critical} />
          <VulnCard severity="high" count={result.vulnerabilities.high} />
          <VulnCard severity="medium" count={result.vulnerabilities.medium} />
          <VulnCard severity="low" count={result.vulnerabilities.low} />
        </div>

        {/* Actions */}
        <div
          style={{
            display: "flex",
            gap: 16,
            marginBottom: 32,
            flexWrap: "wrap",
          }}
        >
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 24px",
              backgroundColor: "#020617",
              border: "1px solid #1f2937",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            <Download className="w-5 h-5" />
            Export PDF
          </button>
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 24px",
              backgroundColor: "#6366f1",
              borderRadius: 8,
              color: "#ffffff",
              border: "none",
              cursor: "pointer",
            }}
          >
            <Award className="w-5 h-5" />
            Mint Attestation NFT
          </button>
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 24px",
              backgroundColor: "#020617",
              border: "1px solid #1f2937",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            <RefreshCw className="w-5 h-5" />
            Re-scan
          </button>
        </div>

        {/* Vulnerabilities */}
        <div
          style={{
            backgroundColor: "#020617",
            border: "1px solid #1f2937",
            borderRadius: 16,
            padding: 32,
          }}
        >
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24 }}>
            Vulnerabilities ({result.issues.length})
          </h2>

          <div className="space-y-4">
            {result.issues.map((issue) => (
              <div
                key={issue.id}
                style={{
                  borderRadius: 12,
                  padding: 24,
                  marginBottom: 8,
                  ...getSeverityStyle(issue.severity),
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 16 }}>
                  {getSeverityIcon(issue.severity)}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                      <span style={{ fontWeight: 600, fontSize: 16, textTransform: "uppercase" }}>
                        {issue.severity}
                      </span>
                      <span style={{ color: "#94a3b8" }}>•</span>
                      <span style={{ color: "#94a3b8" }}>{issue.title}</span>
                    </div>
                    <p style={{ fontSize: 14, marginBottom: 12 }}>{issue.description}</p>
                    <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 16 }}>
                      Line {issue.lineStart}-{issue.lineEnd} | {issue.category}
                    </div>

                    {/* Code Snippet */}
                    <div
                      style={{
                        backgroundColor: "#020617",
                        borderRadius: 8,
                        padding: 16,
                        marginBottom: 16,
                        fontFamily: "monospace",
                        fontSize: 14,
                        overflowX: "auto",
                      }}
                    >
                      <pre style={{ color: "#94a3b8" }}>{issue.codeSnippet}</pre>
                    </div>

                    {/* Fix Button */}
                    <button
                      onClick={() => setShowFix(showFix === issue.id ? null : issue.id)}
                      style={{
                        color: "#6366f1",
                        fontSize: 14,
                        fontWeight: 500,
                        cursor: "pointer",
                        background: "transparent",
                        border: "none",
                        padding: 0,
                      }}
                    >
                      {showFix === issue.id ? "Hide Fix" : "View Fix"}
                    </button>

                    {/* Fix Suggestion */}
                    {showFix === issue.id && (
                      <div
                        style={{
                          marginTop: 16,
                          borderTop: "1px solid rgba(148,163,184,0.5)",
                          paddingTop: 16,
                        }}
                      >
                        <div
                          style={{
                            fontSize: 14,
                            fontWeight: 500,
                            marginBottom: 8,
                            color: "#22c55e",
                          }}
                        >
                          ✓ Fixed Code
                        </div>
                        <div
                          style={{
                            backgroundColor: "#020617",
                            borderRadius: 8,
                            padding: 16,
                            marginBottom: 12,
                            fontFamily: "monospace",
                            fontSize: 14,
                            overflowX: "auto",
                          }}
                        >
                          <pre style={{ color: "#22c55e" }}>{issue.fix}</pre>
                        </div>
                        <div style={{ fontSize: 14, color: "#94a3b8" }}>
                          <strong>Explanation:</strong> {issue.explanation}
                        </div>
                        <div
                          style={{
                            marginTop: 12,
                            display: "flex",
                            gap: 8,
                            flexWrap: "wrap",
                          }}
                        >
                          <button
                            style={{
                              padding: "8px 16px",
                              backgroundColor: "#6366f1",
                              color: "#ffffff",
                              borderRadius: 6,
                              border: "none",
                              fontSize: 14,
                              cursor: "pointer",
                            }}
                          >
                            Copy Fixed Code
                          </button>
                          <button
                            style={{
                              padding: "8px 16px",
                              backgroundColor: "#020617",
                              border: "1px solid #1f2937",
                              borderRadius: 6,
                              fontSize: 14,
                              cursor: "pointer",
                            }}
                          >
                            Download Patch
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function VulnCard({ severity, count }: { severity: string; count: number }) {
  const getIcon = (severity: string) => {
    if (severity === "critical" || severity === "high") {
      return "🔴";
    } else if (severity === "medium") {
      return "🟡";
    } else {
      return "🟢";
    }
  };

  const getStyles = (severity: string) => {
    switch (severity) {
      case "critical":
        return {
          border: "1px solid rgba(248, 113, 113, 0.4)",
          backgroundColor: "rgba(248, 113, 113, 0.06)",
        };
      case "high":
        return {
          border: "1px solid rgba(249, 115, 22, 0.4)",
          backgroundColor: "rgba(249, 115, 22, 0.06)",
        };
      case "medium":
        return {
          border: "1px solid rgba(234, 179, 8, 0.4)",
          backgroundColor: "rgba(234, 179, 8, 0.06)",
        };
      case "low":
        return {
          border: "1px solid rgba(34, 197, 94, 0.4)",
          backgroundColor: "rgba(34, 197, 94, 0.06)",
        };
      default:
        return {
          border: "1px solid rgba(148, 163, 184, 0.3)",
          backgroundColor: "rgba(15, 23, 42, 0.6)",
        };
    }
  };

  return (
    <div
      style={{
        borderRadius: 12,
        padding: 16,
        textTransform: "capitalize",
        textAlign: "left",
        ...getStyles(severity),
      }}
    >
      <div style={{ fontSize: 24, marginBottom: 4 }}>{getIcon(severity)}</div>
      <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>{count}</div>
      <div style={{ fontSize: 14 }}>{severity}</div>
    </div>
  );
}
