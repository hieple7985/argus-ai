#!/usr/bin/env python3

from fastapi import APIRouter

from .scan import router as scan_router
from .results import router as results_router

router = APIRouter()

router.include_router(scan_router, prefix="/scan", tags=["Scan"])
router.include_router(results_router, prefix="/results", tags=["Results"])
