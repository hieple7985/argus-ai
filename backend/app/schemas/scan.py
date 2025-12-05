#!/usr/bin/env python3

from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel


class ScanRequest(BaseModel):
    code: str
    contract_name: Optional[str] = None


class ScanCreateResponse(BaseModel):
    scan_id: str
    status: str


class VulnerabilitySummary(BaseModel):
    critical: int
    high: int
    medium: int
    low: int


class Issue(BaseModel):
    id: int
    severity: str
    category: str
    title: str
    description: str
    line_start: int
    line_end: int
    code_snippet: str
    fix: str
    explanation: str


class ScanResult(BaseModel):
    scan_id: str
    contract_name: str
    scan_time: datetime
    security_score: int
    vulnerabilities: VulnerabilitySummary
    issues: List[Issue]
