from fastapi import APIRouter
from pydantic import BaseModel
import time

router = APIRouter()

class ChatRequest(BaseModel):
    message: str

@router.post("/ask")
def ask_assistant(req: ChatRequest):
    # Mocking Langchain / IBM Granite delay and response
    time.sleep(1) 
    
    response_text = f"I've analyzed the recent data regarding '{req.message}'. Based on the predictive models, reducing HVAC usage by 12% in the Engineering block can save approximately 450 kWh this week, positively impacting SDG 13 (Climate Action)."
    
    return {
        "response": response_text,
        "sources": ["HVAC_Dataset_2026", "Climate_Action_Plan.pdf"]
    }
