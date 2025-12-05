#!/usr/bin/env ts-node
/**
 * GuardianAgent - Monitors on-chain activity and emits alerts
 * 
 * Responsibilities:
 * - Subscribe to on-chain events for monitored contracts
 * - Evaluate transactions against guardian rules
 * - Create alerts on rule violations
 * - Optionally trigger protective actions (pause, etc.)
 */

export interface GuardianConfig {
  id: string;
  contractId: string;
  contractAddress: string;
  chainId: number;
  enabled: boolean;
  rules: GuardianRule[];
  guardianContractAddress?: string;
}

export interface GuardianRule {
  id: string;
  type: 'max_outflow' | 'watch_function' | 'max_single_transfer' | 'custom';
  params: Record<string, any>;
  enabled: boolean;
}

export interface Alert {
  id: string;
  projectId: string;
  contractId: string;
  guardianConfigId: string;
  ruleId: string;
  txHash: string;
  blockNumber: number;
  eventSignature?: string;
  severity: 'info' | 'warning' | 'critical';
  description: string;
  createdAt: Date;
}

export interface TransactionEvent {
  txHash: string;
  blockNumber: number;
  from: string;
  to: string;
  value: bigint;
  functionSelector?: string;
  functionName?: string;
  logs: any[];
}

export class GuardianAgent {
  private configs: Map<string, GuardianConfig> = new Map();
  private alerts: Alert[] = [];
  private isMonitoring: boolean = false;
  private pollingInterval: number = 12000; // ~1 block on EVM

  constructor() {
    // Initialize
  }

  async startMonitoring(config: GuardianConfig): Promise<void> {
    console.log(`[GuardianAgent] Starting monitoring for: ${config.contractAddress}`);
    
    this.configs.set(config.id, config);
    
    if (!this.isMonitoring) {
      this.isMonitoring = true;
      this.pollLoop();
    }
  }

  async stopMonitoring(configId: string): Promise<void> {
    console.log(`[GuardianAgent] Stopping monitoring for config: ${configId}`);
    this.configs.delete(configId);
    
    if (this.configs.size === 0) {
      this.isMonitoring = false;
    }
  }

  private async pollLoop(): Promise<void> {
    while (this.isMonitoring) {
      try {
        await this.checkAllContracts();
      } catch (error) {
        console.error('[GuardianAgent] Poll error:', error);
      }
      
      await this.sleep(this.pollingInterval);
    }
  }

  private async checkAllContracts(): Promise<void> {
    for (const [configId, config] of this.configs) {
      if (!config.enabled) continue;
      
      // TODO: Fetch recent transactions/events via RPC tool
      const events = await this.fetchRecentEvents(config);
      
      for (const event of events) {
        await this.evaluateEvent(config, event);
      }
    }
  }

  private async fetchRecentEvents(config: GuardianConfig): Promise<TransactionEvent[]> {
    // TODO: Use RPC tool to fetch eth_getLogs
    console.log(`[GuardianAgent] Fetching events for: ${config.contractAddress}`);
    return [];
  }

  private async evaluateEvent(config: GuardianConfig, event: TransactionEvent): Promise<void> {
    for (const rule of config.rules) {
      if (!rule.enabled) continue;
      
      const violation = this.checkRule(rule, event);
      
      if (violation) {
        const alert = this.createAlert(config, rule, event, violation);
        this.alerts.push(alert);
        
        console.log(`[GuardianAgent] ALERT: ${alert.description}`);
        
        // TODO: Send webhook notification
        await this.sendNotification(alert);
      }
    }
  }

  private checkRule(rule: GuardianRule, event: TransactionEvent): string | null {
    switch (rule.type) {
      case 'max_outflow':
        const maxOutflow = BigInt(rule.params.maxAmount || 0);
        if (event.value > maxOutflow) {
          return `Transfer of ${event.value} exceeds max outflow limit of ${maxOutflow}`;
        }
        break;
        
      case 'max_single_transfer':
        const maxSingle = BigInt(rule.params.maxAmount || 0);
        if (event.value > maxSingle) {
          return `Single transfer of ${event.value} exceeds limit of ${maxSingle}`;
        }
        break;
        
      case 'watch_function':
        const watchedFunctions = rule.params.functions || [];
        if (event.functionName && watchedFunctions.includes(event.functionName)) {
          return `Watched function called: ${event.functionName}`;
        }
        break;
        
      case 'custom':
        // TODO: Custom rule evaluation
        break;
    }
    
    return null;
  }

  private createAlert(
    config: GuardianConfig,
    rule: GuardianRule,
    event: TransactionEvent,
    violation: string
  ): Alert {
    return {
      id: this.generateId(),
      projectId: '', // TODO: Get from config
      contractId: config.contractId,
      guardianConfigId: config.id,
      ruleId: rule.id,
      txHash: event.txHash,
      blockNumber: event.blockNumber,
      severity: this.getSeverity(rule.type),
      description: violation,
      createdAt: new Date(),
    };
  }

  private getSeverity(ruleType: string): 'info' | 'warning' | 'critical' {
    switch (ruleType) {
      case 'max_outflow':
      case 'max_single_transfer':
        return 'critical';
      case 'watch_function':
        return 'warning';
      default:
        return 'info';
    }
  }

  private async sendNotification(alert: Alert): Promise<void> {
    // TODO: Send to Discord/Telegram webhook
    console.log(`[GuardianAgent] Notification sent for alert: ${alert.id}`);
  }

  getAlerts(contractId?: string): Alert[] {
    if (contractId) {
      return this.alerts.filter(a => a.contractId === contractId);
    }
    return this.alerts;
  }

  private generateId(): string {
    return `alert_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export default GuardianAgent;
