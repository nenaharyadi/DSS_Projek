"""
FastAPI Backend Endpoints untuk Sistem DSS Jatinangor (AHP - Entropy - TOPSIS)
Terintegrasi dengan AHP-decision-matrix-jatinangor.json
Role: Person 2 (Backend Developer)
Cara menjalankan: uvicorn api:app --reload
"""

from typing import List, Optional
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from dss_engine import (
    calculate_ahp,
    load_jatinangor_dataset,
    run_dss_pipeline,
)

app = FastAPI(
    title="Jatinangor Air Quality & Spatial Intervention DSS API",
    description="Backend Engine AHP-Entropy-TOPSIS untuk 10 Desa di Kecamatan Jatinangor",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class DSSRequest(BaseModel):
    decision_matrix: Optional[List[List[float]]] = Field(
        default=None, description="Opsional: jika kosong otomatis pakai data dari JSON"
    )
    pairwise_matrix: Optional[List[List[float]]] = Field(
        default=None, description="Opsional: jika kosong otomatis pakai matriks AHP dari JSON"
    )
    alpha: float = Field(
        0.5, ge=0.0, le=1.0, description="Parameter penyeimbang bobot AHP vs Entropy [0, 1]"
    )
    criteria_types: Optional[List[str]] = None
    alternative_ids: Optional[List[str]] = None
    alternative_names: Optional[List[str]] = None


class AHPOnlyRequest(BaseModel):
    pairwise_matrix: List[List[float]]


@app.get("/")
def health_check():
    return {
        "status": "ok",
        "service": "Jatinangor DSS Backend (AHP-Entropy-TOPSIS)",
    }


@app.get("/api/v1/dataset/default")
def get_default_dataset():
    """Mengambil dataset awal 10 desa & matriks AHP dari file JSON untuk ditampilkan di form Frontend."""
    try:
        return load_jatinangor_dataset()
    except FileNotFoundError as err:
        raise HTTPException(status_code=404, detail=str(err))


@app.get("/api/v1/dss/simulate")
def simulate_with_alpha(
    alpha: float = Query(0.5, ge=0.0, le=1.0, description="Nilai slider alpha (0.0 - 1.0)")
):
    """Endpoint cepat saat user menggeser slider alpha tanpa mengubah matriks awal."""
    try:
        return run_dss_pipeline(alpha=alpha)
    except Exception as err:
        raise HTTPException(status_code=400, detail=str(err))


@app.post("/api/v1/ahp/validate")
def validate_ahp_matrix(payload: AHPOnlyRequest):
    """Endpoint real-time untuk mengecek Consistency Ratio (CR < 0.1) saat matriks Saaty diubah."""
    try:
        return calculate_ahp(payload.pairwise_matrix)
    except ValueError as err:
        raise HTTPException(status_code=400, detail=str(err))


@app.post("/api/v1/dss/evaluate")
def evaluate_dss(payload: DSSRequest):
    """Endpoint utama: menghitung AHP, Entropy, Bobot Hibrida, dan Peringkat TOPSIS."""
    try:
        return run_dss_pipeline(
            decision_matrix=payload.decision_matrix,
            pairwise_matrix=payload.pairwise_matrix,
            alpha=payload.alpha,
            criteria_types=payload.criteria_types,
            alternative_ids=payload.alternative_ids,
            alternative_names=payload.alternative_names,
        )
    except ValueError as err:
        raise HTTPException(status_code=400, detail=str(err))