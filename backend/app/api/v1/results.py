#!/usr/bin/env python3

from fastapi import APIRouter, HTTPException

from app.schemas.scan import ScanResult
from app.services.scan_service import scan_service

router = APIRouter()


@router.get("/{scan_id}", response_model=ScanResult)
async def get_scan_result(scan_id: str) -> ScanResult:
    """Get detailed scan result by ID.

    Currently returns a deterministic demo result. In the next phase this
    will read from a database or cache populated by the analyzer pipeline.
    """
    result = scan_service.get_scan(scan_id)
    if not result:
        raise HTTPException(status_code=404, detail="Scan result not found")
    return result
