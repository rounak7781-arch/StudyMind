import os
import uvicorn
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from models.schemas import (
    SummarizeRequest, SummarizeResponse,
    QuizGenRequest, QuizGenResponse,
    QuestionGenRequest, QuestionGenResponse,
    ChatRequest, ChatResponse,
    RecommendationRequest, RecommendationResponse
)
from services.external_ai import AIServiceFacade

load_dotenv()

app = FastAPI(
    title="StudyMind AI – Python NLP & Intelligence Service",
    description="Microservice providing text summarization, quiz generation, question generation, AI study assistant, and explainable recommendations.",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows requests from Node.js backend and React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/", tags=["Health"])
def root():
    return {
        "service": "StudyMind AI Microservice",
        "status": "online",
        "version": "1.0.0",
        "engine": "FastAPI + Hybrid NLP / Fallback Engine",
        "endpoints": [
            "/health",
            "/api/ai/summarize",
            "/api/ai/generate-quiz",
            "/api/ai/generate-questions",
            "/api/ai/chat",
            "/api/ai/recommendations"
        ]
    }

@app.get("/health", tags=["Health"])
def health_check():
    return {
        "status": "healthy",
        "service": "ai-service",
        "timestamp": os.getenv("PORT", "8000")
    }

@app.post("/api/ai/summarize", response_model=SummarizeResponse, tags=["AI Features"])
def summarize_text(payload: SummarizeRequest):
    try:
        result = AIServiceFacade.summarize(payload.text, payload.max_sentences)
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Summarization processing error: {str(e)}"
        )

@app.post("/api/ai/generate-quiz", response_model=QuizGenResponse, tags=["AI Features"])
def generate_quiz(payload: QuizGenRequest):
    try:
        result = AIServiceFacade.generate_quiz(
            text=payload.text,
            num_questions=payload.num_questions,
            subject=payload.subject
        )
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Quiz generation error: {str(e)}"
        )

@app.post("/api/ai/generate-questions", response_model=QuestionGenResponse, tags=["AI Features"])
def generate_questions(payload: QuestionGenRequest):
    try:
        result = AIServiceFacade.generate_questions(
            text=payload.text,
            difficulty=payload.difficulty,
            count=payload.count
        )
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Question generation error: {str(e)}"
        )

@app.post("/api/ai/chat", response_model=ChatResponse, tags=["AI Features"])
def assistant_chat(payload: ChatRequest):
    try:
        history_dicts = [{"role": m.role, "content": m.content} for m in payload.history] if payload.history else []
        result = AIServiceFacade.chat(
            message=payload.message,
            history=history_dicts,
            context=payload.context
        )
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Assistant chat error: {str(e)}"
        )

@app.post("/api/ai/recommendations", response_model=RecommendationResponse, tags=["AI Features"])
def generate_recommendations(payload: RecommendationRequest):
    try:
        subjects_data = [s.model_dump() for s in payload.subjects]
        result = AIServiceFacade.recommendations(subjects_data)
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Recommendation computation error: {str(e)}"
        )

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
