#!/usr/bin/env python3

from datetime import datetime, timedelta
from typing import Dict, Optional, List
from uuid import uuid4
import re

from app.schemas.scan import ScanResult, VulnerabilitySummary, Issue


class ScanService:
    def __init__(self) -> None:
        self._results: Dict[str, ScanResult] = {}
        self._seed_demo_result()

    def _seed_demo_result(self) -> None:
        demo_id = "demo-scan-1"
        if demo_id in self._results:
            return

        vulnerabilities = VulnerabilitySummary(
            critical=0,
            high=1,
            medium=2,
            low=3,
        )

        issues = [
            Issue(
                id=1,
                severity="high",
                category="access_control",
                title="Missing Access Control",
                description=(
                    "Public function `withdraw` lacks signer verification. "
                    "Any user can call this function."
                ),
                line_start=45,
                line_end=52,
                code_snippet=(
                    "45 | public fun withdraw(amount: u64) {\n"
                    "46 |     let balance = borrow_global_mut(...);\n"
                    "47 |     balance.value = balance.value - amount;\n"
                    "48 | }"
                ),
                fix=(
                    "45 | public fun withdraw(\n"
                    "46 |     account: &signer,\n"
                    "47 |     amount: u64\n"
                    "48 | ) {\n"
                    "49 |     let addr = signer::address_of(account);\n"
                    "50 |     assert!(addr == @owner, E_NOT_AUTHORIZED);\n"
                    "51 |     let balance = borrow_global_mut(...);\n"
                    "52 |     balance.value = balance.value - amount;\n"
                    "53 | }"
                ),
                explanation=(
                    "Added signer parameter and authorization check before allowing withdrawal."
                ),
            ),
            Issue(
                id=2,
                severity="medium",
                category="arithmetic",
                title="Integer Overflow Risk",
                description="Addition operation without overflow check.",
                line_start=78,
                line_end=78,
                code_snippet="78 | total = total + amount;",
                fix=(
                    "78 | total = total + amount;\n"
                    "79 | assert!(total >= amount, E_OVERFLOW);"
                ),
                explanation="Added overflow check after addition.",
            ),
            Issue(
                id=3,
                severity="medium",
                category="resource_safety",
                title="Resource Not Properly Stored",
                description="Resource moved but not properly handled.",
                line_start=92,
                line_end=95,
                code_snippet=(
                    "92 | let resource = move_from<Resource>(addr);\n"
                    "93 | // Missing storage"
                ),
                fix=(
                    "92 | let resource = move_from<Resource>(addr);\n"
                    "93 | move_to(account, resource);"
                ),
                explanation="Ensure resource is stored after being moved.",
            ),
        ]

        result = ScanResult(
            scan_id=demo_id,
            contract_name="TokenSwap.move",
            scan_time=datetime.utcnow() - timedelta(hours=2),
            security_score=85,
            vulnerabilities=vulnerabilities,
            issues=issues,
        )

        self._results[demo_id] = result

    def create_scan(self, code: str, contract_name: Optional[str]) -> ScanResult:
        scan_id = f"scan-{uuid4().hex[:8]}"
        result = self._analyze_code(scan_id, code or "", contract_name)
        self._results[scan_id] = result
        return result

    def get_scan(self, scan_id: str) -> Optional[ScanResult]:
        return self._results.get(scan_id) or self._results.get("demo-scan-1")

    def _analyze_code(
        self,
        scan_id: str,
        code: str,
        contract_name: Optional[str],
    ) -> ScanResult:
        lines = code.splitlines() or [""]
        issues: List[Issue] = []
        next_id = 1

        found, next_id = self._find_missing_access_control(lines, next_id)
        issues.extend(found)

        found, next_id = self._find_overflow_risk(lines, next_id)
        issues.extend(found)

        found, next_id = self._find_resource_issues(lines, next_id)
        issues.extend(found)

        vulnerabilities = self._build_summary(issues)
        score = self._calculate_score(vulnerabilities)

        return ScanResult(
            scan_id=scan_id,
            contract_name=contract_name or "UnknownContract.move",
            scan_time=datetime.utcnow(),
            security_score=score,
            vulnerabilities=vulnerabilities,
            issues=issues,
        )

    def _find_missing_access_control(
        self,
        lines: List[str],
        start_id: int,
    ) -> tuple[List[Issue], int]:
        issues: List[Issue] = []
        current_id = start_id
        pattern = "public fun withdraw"

        for idx, line in enumerate(lines, start=1):
            if pattern in line and "&signer" not in line:
                snippet = self._extract_snippet(lines, idx, idx + 3)
                issues.append(
                    Issue(
                        id=current_id,
                        severity="high",
                        category="access_control",
                        title="Missing Access Control",
                        description=(
                            "Public function `withdraw` does not verify the caller. "
                            "Any account can call this function."
                        ),
                        line_start=idx,
                        line_end=min(idx + 3, len(lines)),
                        code_snippet=snippet,
                        fix=(
                            "Add a signer parameter and an authorization check, e.g.:\n"
                            "public fun withdraw(account: &signer, amount: u64) {\n"
                            "    let addr = signer::address_of(account);\n"
                            "    assert!(addr == @owner, E_NOT_AUTHORIZED);\n"
                            "    // ...\n"
                            "}"
                        ),
                        explanation="Require a signer parameter and authorization check before allowing withdrawals.",
                    )
                )
                current_id += 1

        return issues, current_id

    def _find_overflow_risk(
        self,
        lines: List[str],
        start_id: int,
    ) -> tuple[List[Issue], int]:
        issues: List[Issue] = []
        current_id = start_id
        # Match patterns of the form `x = x + y` where x and y are identifiers
        pattern = re.compile(r"\b([A-Za-z0-9_\.]+)\s*=\s*\1\s*\+\s*([A-Za-z0-9_\.]+)\b")

        for idx, line in enumerate(lines, start=1):
            if pattern.search(line):
                snippet = self._extract_snippet(lines, idx, idx)
                issues.append(
                    Issue(
                        id=current_id,
                        severity="medium",
                        category="arithmetic",
                        title="Integer Overflow Risk",
                        description="Addition without overflow check (pattern `x = x + y`).",
                        line_start=idx,
                        line_end=idx,
                        code_snippet=snippet,
                        fix=(
                            "Add an overflow check, for example:\n"
                            "x = x + y;\n"
                            "assert!(x >= y, E_OVERFLOW);"
                        ),
                        explanation="Ensure arithmetic operations validate that the new value did not overflow.",
                    )
                )
                current_id += 1

        return issues, current_id

    def _find_resource_issues(
        self,
        lines: List[str],
        start_id: int,
    ) -> tuple[List[Issue], int]:
        issues: List[Issue] = []
        current_id = start_id

        joined = "\n".join(lines)
        if "move_from<" in joined and "move_to" not in joined:
            for idx, line in enumerate(lines, start=1):
                if "move_from<" in line:
                    snippet = self._extract_snippet(lines, idx, idx + 2)
                    issues.append(
                        Issue(
                            id=current_id,
                            severity="medium",
                            category="resource_safety",
                            title="Resource Not Properly Stored",
                            description="Resource is moved out with `move_from` but not stored or destroyed.",
                            line_start=idx,
                            line_end=min(idx + 2, len(lines)),
                            code_snippet=snippet,
                            fix=(
                                "After calling `move_from`, ensure the resource is stored again, e.g.:\n"
                                "let resource = move_from<Resource>(addr);\n"
                                "move_to(account, resource);"
                            ),
                            explanation="Every resource moved with `move_from` must be stored or destroyed before function exit.",
                        )
                    )
                    current_id += 1
                    break

        return issues, current_id

    def _extract_snippet(self, lines: List[str], start: int, end: int) -> str:
        start = max(start, 1)
        end = min(end, len(lines))
        return "\n".join(
            f"{idx:>3} | {lines[idx - 1]}" for idx in range(start, end + 1)
        )

    def _build_summary(self, issues: List[Issue]) -> VulnerabilitySummary:
        critical = sum(1 for i in issues if i.severity == "critical")
        high = sum(1 for i in issues if i.severity == "high")
        medium = sum(1 for i in issues if i.severity == "medium")
        low = sum(1 for i in issues if i.severity == "low")
        return VulnerabilitySummary(
            critical=critical,
            high=high,
            medium=medium,
            low=low,
        )

    def _calculate_score(self, summary: VulnerabilitySummary) -> int:
        score = 95
        score -= summary.critical * 25
        score -= summary.high * 15
        score -= summary.medium * 8
        score -= summary.low * 3

        if score < 0:
            return 0
        if score > 100:
            return 100
        return score


scan_service = ScanService()
