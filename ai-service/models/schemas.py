from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class SummarizeRequest(BaseModel):
    text: str = Field(..., min_length=10, description="The study material text to summarize")
    max_sentences: Optional[int] = Field(default=3, ge=1, le=10)

class SummarizeResponse(BaseModel):
    summary: str
    key_points: List[str]
    important_terms: List[str]
    word_count_original: int
    word_count_summary: int
    reduction_percentage: float
    source: str = "nlp_engine"

class QuizQuestion(BaseModel):
    id: int
    question: str
    options: List[str]
    correct_answer: str
    explanation: str

class QuizGenRequest(BaseModel):
    text: str = Field(..., min_length=10, description="Source study material or topic")
    num_questions: Optional[int] = Field(default=5, ge=1, le=10)
    subject: Optional[str] = Field(default="General")

class QuizGenResponse(BaseModel):
    title: str
    subject: str
    questions: List[QuizQuestion]
    total_questions: int
    source: str = "nlp_engine"

class QuestionItem(BaseModel):
    id: int
    type: str  # "short_answer", "long_answer", "exam_important"
    difficulty: str  # "easy", "medium", "hard"
    question: str
    model_answer_or_guidelines: str
    marks: int

class QuestionGenRequest(BaseModel):
    text: str = Field(..., min_length=10, description="Study material or topic")
    difficulty: Optional[str] = Field(default="medium", description="easy, medium, hard, all")
    count: Optional[int] = Field(default=6, ge=1, le=15)

class QuestionGenResponse(BaseModel):
    topic: str
    difficulty: str
    questions: List[QuestionItem]
    total: int
    source: str = "nlp_engine"

class ChatMessage(BaseModel):
    role: str  # "user" or "assistant"
    content: str

class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1)
    history: Optional[List[ChatMessage]] = Field(default_factory=list)
    context: Optional[str] = None

class ChatResponse(BaseModel):
    reply: str
    suggested_follow_ups: List[str]
    detected_topic: Optional[str] = None
    source: str = "nlp_engine"

class SubjectScore(BaseModel):
    subject: str
    average_score: float
    quizzes_taken: int
    study_hours: Optional[float] = 0.0

class RecommendationRequest(BaseModel):
    subjects: List[SubjectScore]
    recent_activity: Optional[List[str]] = Field(default_factory=list)

class RecommendationItem(BaseModel):
    id: str
    subject: str
    priority: str  # "high", "medium", "low"
    title: str
    message: str
    recommended_topics: List[str]
    action_type: str  # "quiz_revision", "study_time", "practice"

class RecommendationResponse(BaseModel):
    overall_assessment: str
    recommendations: List[RecommendationItem]
    generated_at: str
    source: str = "nlp_engine"
