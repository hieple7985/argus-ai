#!/usr/bin/env ts-node
/**
 * ToolRunnerAgent - Wraps external tools and scripts
 * 
 * Responsibilities:
 * - Run pattern-based checks
 * - Execute external static analyzers (optional)
 * - Normalize tool outputs into findings format
 */

import { Finding } from './analyzer';

export interface ToolResult {
  toolName: string;
  success: boolean;
  findings: Finding[];
  rawOutput?: any;
  executionTime: number;
}

export class ToolRunnerAgent {
  private availableTools: string[] = [
    'pattern-matcher',
    'slither', // Optional: external tool
    'mythril', // Optional: external tool
  ];

  constructor() {
    // Initialize
  }

  async run(metadata: any): Promise<Finding[]> {
    console.log('[ToolRunnerAgent] Running security tools...');
    
    const allFindings: Finding[] = [];
    
    // Run pattern matcher (always available)
    const patternResult = await this.runPatternMatcher(metadata.sourceCode);
    allFindings.push(...patternResult.findings);
    
    // TODO: Run external tools if available
    // const slitherResult = await this.runSlither(metadata);
    // allFindings.push(...slitherResult.findings);
    
    return allFindings;
  }

  private async runPatternMatcher(sourceCode: string): Promise<ToolResult> {
    const startTime = Date.now();
    const findings: Finding[] = [];

    if (!sourceCode) {
      return {
        toolName: 'pattern-matcher',
        success: false,
        findings: [],
        executionTime: Date.now() - startTime,
      };
    }

    // Solidity-specific patterns
    const patterns = [
      {
        regex: /pragma solidity \^?0\.[0-4]\./,
        finding: {
          severity: 'medium' as const,
          category: 'outdated-compiler',
          title: 'Outdated Solidity Version',
          description: 'Contract uses an outdated Solidity version',
          impact: 'May contain known vulnerabilities fixed in newer versions',
          recommendation: 'Upgrade to Solidity 0.8.x or later',
        },
      },
      {
        regex: /assembly\s*\{/,
        finding: {
          severity: 'info' as const,
          category: 'inline-assembly',
          title: 'Inline Assembly Used',
          description: 'Contract contains inline assembly code',
          impact: 'Assembly bypasses Solidity safety checks',
          recommendation: 'Review assembly code carefully for security issues',
        },
      },
      {
        regex: /delegatecall/,
        finding: {
          severity: 'high' as const,
          category: 'delegatecall',
          title: 'Delegatecall Usage Detected',
          description: 'Contract uses delegatecall which can be dangerous',
          impact: 'Malicious contract could modify storage unexpectedly',
          recommendation: 'Ensure delegatecall target is trusted and immutable',
        },
      },
      {
        regex: /block\.(timestamp|number)/,
        finding: {
          severity: 'low' as const,
          category: 'block-dependency',
          title: 'Block Variable Dependency',
          description: 'Contract relies on block.timestamp or block.number',
          impact: 'Miners can manipulate these values slightly',
          recommendation: 'Avoid using for critical logic or randomness',
        },
      },
      {
        regex: /transfer\s*\(/,
        finding: {
          severity: 'info' as const,
          category: 'transfer-usage',
          title: 'Transfer Function Used',
          description: 'Contract uses transfer() for sending ETH',
          impact: 'transfer() has 2300 gas limit, may fail with contract recipients',
          recommendation: 'Consider using call{value:}() with reentrancy guard',
        },
      },
    ];

    for (const pattern of patterns) {
      if (pattern.regex.test(sourceCode)) {
        findings.push({
          id: this.generateId(),
          ...pattern.finding,
        });
      }
    }

    return {
      toolName: 'pattern-matcher',
      success: true,
      findings,
      executionTime: Date.now() - startTime,
    };
  }

  private async runSlither(metadata: any): Promise<ToolResult> {
    // TODO: Integrate with Slither CLI
    console.log('[ToolRunnerAgent] Slither integration - TODO');
    return {
      toolName: 'slither',
      success: false,
      findings: [],
      executionTime: 0,
    };
  }

  private generateId(): string {
    return `tool_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}

export default ToolRunnerAgent;
