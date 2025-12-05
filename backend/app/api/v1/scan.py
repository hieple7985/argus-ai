#!/usr/bin/env python3

from fastapi import APIRouter

from app.schemas.scan import ScanRequest, ScanCreateResponse
from app.services.scan_service import scan_service

router = APIRouter()


@router.post("/", response_model=ScanCreateResponse)
async def create_scan(request: ScanRequest) -> ScanCreateResponse:
    """Create a new scan job for a Move contract.

    For now this is a mock endpoint that always returns a deterministic
    demo scan ID. Later it will trigger real analysis with GPT-4 and
    Move static analysis.
    """
    result = scan_service.create_scan(request.code, request.contract_name)
    return ScanCreateResponse(scan_id=result.scan_id, status="completed")
