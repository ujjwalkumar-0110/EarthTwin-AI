from fastapi import APIRouter

router = APIRouter()

@router.get("/forecast")
def get_forecast():
    return {
        "confidence_score": 0.942,
        "predictions": [
            {"month": "Jun", "predicted": 6200},
            {"month": "Jul", "predicted": 6800},
            {"month": "Aug", "predicted": 7500},
            {"month": "Sep", "predicted": 7000}
        ],
        "alerts": [
            {"type": "warning", "message": "Peak Load Warning for August"},
            {"type": "optimization", "message": "Shift data center workloads to off-peak"}
        ]
    }
