from fastapi import APIRouter

router = APIRouter()

@router.get("/metrics")
def get_metrics():
    return {
        "sustainability_score": 92,
        "electricity_kwh": 24500,
        "water_usage_l": 142000,
        "carbon_emissions_tons": 4.2,
        "aqi": 45
    }
