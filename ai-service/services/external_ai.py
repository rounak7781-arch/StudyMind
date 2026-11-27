import os
import json
import logging
import requests
from typing import Dict, Any, List, Optional
from services.nlp_engine import NLPEngine

logger = logging.getLogger("studymind.ai")

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "").strip()
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "").strip()

class AIServiceFacade:
    """
    Unified AI Service Facade:
    - Automatically uses local NLPEngine by default (100% free, offline, reliable)
    - If an external API key is provided, attempts external enhancement
    - Falls back instantly to NLPEngine if external call fails
    """

    @classmethod
    def summarize(cls, text: str, max_sentences: int = 3) -> Dict[str, Any]:
        # Local NLP Engine is fast, predictable, and fully offline
        if not OPENAI_API_KEY and not GROQ_API_KEY:
            return NLPEngine.summarize(text, max_sentences)

        try:
            # External AI integration if configured
            if OPENAI_API_KEY:
                headers = {
                    "Authorization": f"Bearer {OPENAI_API_KEY}",
                    "Content-Type": "application/json"
                }
                payload = {
                    "model": "gpt-3.5-turbo",
                    "messages": [
                        {"role": "system", "content": "You are StudyMind AI, an expert academic assistant. Output valid JSON with keys: summary, key_points (list of strings), important_terms (list of strings)."},
                        {"role": "user", "content": f"Summarize this academic text into {max_sentences} concise sentences, extract key points and important terms:\n\n{text}"}
                    ],
                    "temperature": 0.3
                }
                resp = requests.post("https://api.openai.com/v1/chat/completions", headers=headers, json=payload, timeout=8)
                if resp.status_code == 200:
                    data = resp.json()
                    content = data["choices"][0]["message"]["content"]
                    parsed = json.loads(content)
                    orig_w = len(text.split())
                    sum_w = len(parsed.get("summary", "").split())
                    return {
                        "summary": parsed.get("summary", ""),
                        "key_points": parsed.get("key_points", []),
                        "important_terms": parsed.get("important_terms", []),
                        "word_count_original": orig_w,
                        "word_count_summary": sum_w,
                        "reduction_percentage": round(max(0.0, (1 - (sum_w / max(1, orig_w)))) * 100, 1),
                        "source": "OpenAI (Enhanced)"
                    }
        except Exception as e:
            logger.warning(f"External AI summarization failed: {e}. Falling back to Local NLP Engine.")

        return NLPEngine.summarize(text, max_sentences)

    @classmethod
    def generate_quiz(cls, text: str, num_questions: int = 5, subject: str = "General") -> Dict[str, Any]:
        return NLPEngine.generate_quiz(text, num_questions, subject)

    @classmethod
    def generate_questions(cls, text: str, difficulty: str = "medium", count: int = 6) -> Dict[str, Any]:
        return NLPEngine.generate_questions(text, difficulty, count)

    @classmethod
    def chat(cls, message: str, history: List[Dict[str, str]] = None, context: str = None) -> Dict[str, Any]:
        # External check if configured
        if (OPENAI_API_KEY or GROQ_API_KEY):
            try:
                if OPENAI_API_KEY:
                    headers = {
                        "Authorization": f"Bearer {OPENAI_API_KEY}",
                        "Content-Type": "application/json"
                    }
                    messages = [
                        {"role": "system", "content": "You are StudyMind AI, a friendly, encouraging academic tutor. Provide clear, structured, well-formatted markdown explanations for college students."}
                    ]
                    if history:
                        for h in history[-4:]:
                            messages.append({"role": h.get("role", "user"), "content": h.get("content", "")})
                    if context:
                        messages.append({"role": "system", "content": f"Context for the query:\n{context}"})
                    messages.append({"role": "user", "content": message})

                    resp = requests.post("https://api.openai.com/v1/chat/completions", headers=headers, json={
                        "model": "gpt-3.5-turbo",
                        "messages": messages,
                        "temperature": 0.5
                    }, timeout=8)
                    if resp.status_code == 200:
                        content = resp.json()["choices"][0]["message"]["content"]
                        return {
                            "reply": content,
                            "suggested_follow_ups": [
                                "Can you explain this with a code example?",
                                "Generate practice questions on this topic",
                                "What is the real-world application of this?"
                            ],
                            "detected_topic": "Academic Topic",
                            "source": "OpenAI LLM"
                        }
            except Exception as e:
                logger.warning(f"External AI chat failed: {e}. Falling back to Local NLP Engine.")

        return NLPEngine.assistant_chat(message, history, context)

    @classmethod
    def recommendations(cls, subjects_data: List[Dict[str, Any]]) -> Dict[str, Any]:
        return NLPEngine.generate_recommendations(subjects_data)
