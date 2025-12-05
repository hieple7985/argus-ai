#!/usr/bin/env ts-node
/**
 * AnalyzerAgent - Analyzes smart contracts for vulnerabilities
 * 
 * Responsibilities:
 * - Parse Solidity/ABI
 * - Run heuristic checks
 * - Call LLM for deep analysis
 * - Generate structured findings
 */

export interface ContractMetadata {
  address: string;
  chainId: number;
  sourceCode?: string;
  abi?: any[];
  name?: string;
}

export interface AnalysisResult {
  findings: Finding[];
  riskScore: number;
  summary: string;
}

export interface Finding {
  id: string;
  severity: 'info' | 'low' | 'medium' | 'high' | 'critical';
  category: string;
  title: string;
  description: string;
  impact: string;
  recommendation: string;
  lineStart?: number;
  lineEnd?: number;
  codeSnippet?: string;
}

export class AnalyzerAgent {
  private toolRunnerAgent: any; // TODO: ToolRunnerAgent

  constructor() {
    // Initialize
  }

  async analyze(metadata: ContractMetadata): Promise<AnalysisResult> {
    console.log(`[AnalyzerAgent] Analyzing contract: ${metadata.address}`);

    const findings: Finding[] = [];

    // Step 1: Fetch source/ABI if not provided
    if (!metadata.sourceCode && !metadata.abi) {
      // TODO: Use source-fetch tool
    }

    // Step 2: Run heuristic checks
    if (metadata.sourceCode) {
      const heuristicFindings = this.runHeuristicChecks(metadata.sourceCode);
      findings.push(...heuristicFindings);
    }

    // Step 3: Call ToolRunnerAgent for external tools
    const toolFindings = await this.toolRunnerAgent?.run(metadata);
    if (toolFindings) {
      findings.push(...toolFindings);
    }

    // Step 4: LLM analysis via Nullshot
    const llmFindings = await this.runLLMAnalysis(metadata);
    findings.push(...llmFindings);

    // Calculate risk score
    const riskScore = this.calculateRiskScore(findings);

    return {
      findings,
      riskScore,
      summary: this.generateSummary(findings, riskScore),
    };
  }

  private runHeuristicChecks(sourceCode: string): Finding[] {
    const findings: Finding[] = [];

    // Reentrancy check
    if (sourceCode.includes('call{value:') && !sourceCode.includes('nonReentrant')) {
      findings.push({
        id: this.generateId(),
        severity: 'high',
        category: 'reentrancy',
        title: 'Potential Reentrancy Vulnerability',
        description: 'External call with value transfer detected without reentrancy guard',
        impact: 'Attacker could drain contract funds through recursive calls',
        recommendation: 'Use OpenZeppelin ReentrancyGuard or checks-effects-interactions pattern',
      });
    }

    // Unchecked return value
    if (sourceCode.match(/\.call\{.*\}\(.*\);/) && !sourceCode.includes('require(success')) {
      findings.push({
        id: this.generateId(),
        severity: 'medium',
        category: 'unchecked-call',
        title: 'Unchecked External Call Return Value',
        description: 'External call return value not checked',
        impact: 'Silent failures could lead to unexpected behavior',
        recommendation: 'Always check return value: require(success, "Call failed")',
      });
    }

    // tx.origin usage
    if (sourceCode.includes('tx.origin')) {
      findings.push({
        id: this.generateId(),
        severity: 'high',
        category: 'access-control',
        title: 'tx.origin Used for Authorization',
        description: 'tx.origin is used which can be exploited via phishing',
        impact: 'Attacker could trick user into calling malicious contract',
        recommendation: 'Use msg.sender instead of tx.origin for authorization',
      });
    }

    // Unprotected selfdestruct
    if (sourceCode.includes('selfdestruct') || sourceCode.includes('suicide')) {
      findings.push({
        id: this.generateId(),
        severity: 'critical',
        category: 'access-control',
        title: 'Selfdestruct Function Detected',
        description: 'Contract contains selfdestruct which could destroy the contract',
        impact: 'Contract could be permanently destroyed, losing all funds',
        recommendation: 'Ensure selfdestruct is properly protected with access control',
      });
    }

    return findings;
  }

  private async runLLMAnalysis(metadata: ContractMetadata): Promise<Finding[]> {
    // TODO: Integrate with Nullshot LLM
    console.log('[AnalyzerAgent] LLM analysis - TODO: Nullshot integration');
    return [];
  }

  private calculateRiskScore(findings: Finding[]): number {
    if (findings.length === 0) return 100;

    const severityWeights = {
      critical: 25,
      high: 15,
      medium: 8,
      low: 3,
      info: 1,
    };

    let totalPenalty = 0;
    for (const finding of findings) {
      totalPenalty += severityWeights[finding.severity] || 0;
    }

    return Math.max(0, 100 - totalPenalty);
  }

  private generateSummary(findings: Finding[], riskScore: number): string {
    const criticalCount = findings.filter(f => f.severity === 'critical').length;
    const highCount = findings.filter(f => f.severity === 'high').length;
    
    if (criticalCount > 0) {
      return `Critical security issues found. Immediate attention required.`;
    } else if (highCount > 0) {
      return `High severity issues detected. Review recommended before deployment.`;
    } else if (findings.length > 0) {
      return `Some issues found. Consider addressing before production use.`;
    }
    return `No significant issues detected. Contract appears secure.`;
  }

  private generateId(): string {
    return `finding_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}

export default AnalyzerAgent;
