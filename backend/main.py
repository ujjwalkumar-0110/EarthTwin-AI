from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import dashboard, predictions, chat

app = FastAPI(
    title="EarthTwin AI API",
    description="Backend API for EarthTwin AI Platform",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to frontend domains
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["Dashboard"])
app.include_router(predictions.router, prefix="/api/predictions", tags=["Predictions"])
app.include_router(chat.router, prefix="/api/chat", tags=["AI Chat"])

@app.get("/")
def read_root():
    return {"status": "ok", "message": "EarthTwin AI API is running."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
