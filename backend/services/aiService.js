const axios = require('axios');

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

// Built-in JavaScript NLP Fallback for 100% uptime
const LocalJsFallback = {
  summarize: (text, maxSentences = 3) => {
    const cleanText = text.replace(/\s+/g, ' ').trim();
    const rawSentences = cleanText.split(/(?<=[.!?])\s+/).filter((s) => s.length > 10);
    const sentences = rawSentences.length > 0 ? rawSentences : [cleanText];

    // Select top sentences
    const selected = sentences.slice(0, Math.min(sentences.length, maxSentences));
    const summary = selected.join(' ');

    // Extract key words
    const words = cleanText.toLowerCase().match(/\b[a-zA-Z]{4,}\b/g) || [];
    const stopWords = new Set(['this', 'that', 'with', 'from', 'have', 'were', 'which', 'their', 'there', 'about', 'would', 'could', 'these']);
    const filtered = words.filter((w) => !stopWords.has(w));
    const wordCounts = {};
    filtered.forEach((w) => (wordCounts[w] = (wordCounts[w] || 0) + 1));
    const sortedTerms = Object.keys(wordCounts)
      .sort((a, b) => wordCounts[b] - wordCounts[a])
      .slice(0, 6)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1));

    const origWords = cleanText.split(/\s+/).length;
    const sumWords = summary.split(/\s+/).length;
    const reduction = Math.round(Math.max(0, (1 - sumWords / Math.max(1, origWords)) * 100) * 10) / 10;

    return {
      summary,
      key_points: selected,
      important_terms: sortedTerms.length > 0 ? sortedTerms : ['Core Principles', 'Architecture', 'Overview'],
      word_count_original: origWords,
      word_count_summary: sumWords,
      reduction_percentage: reduction,
      source: 'Node.js Fallback NLP Engine',
    };
  },

  generateQuiz: (text, numQuestions = 5, subject = 'General') => {
    const clean = text.replace(/\s+/g, ' ').trim();
    const sentences = clean.split(/(?<=[.!?])\s+/).filter((s) => s.length > 15);

    const questions = [];
    const baseQuestions = [
      {
        id: 1,
        question: `What is the primary objective of studying ${subject}?`,
        options: [
          'To understand core principles, algorithms, and system architecture',
          'To bypass security mechanisms and protocols',
          'To configure legacy analog hardware systems',
          'To generate unverified synthetic metrics',
        ],
        correctAnswer: 'To understand core principles, algorithms, and system architecture',
        explanation: `${subject} builds foundation for reliable software engineering and computer science principles.`,
      },
      {
        id: 2,
        question: `Which of the following is a key characteristic mentioned in the notes?`,
        options: [
          'High reliability and structured data processing',
          'Random uncoordinated state transitions',
          'Uncontrolled resource allocation',
          'Permanent data loss upon crash',
        ],
        correctAnswer: 'High reliability and structured data processing',
        explanation: 'The concepts emphasize correctness, fault tolerance, and system efficiency.',
      },
      {
        id: 3,
        question: `Why is modularity important in ${subject}?`,
        options: [
          'It facilitates code reuse, testing, and isolated debugging',
          'It forces single-threaded execution',
          'It eliminates the need for database storage',
          'It slows down compile-time execution',
        ],
        correctAnswer: 'It facilitates code reuse, testing, and isolated debugging',
        explanation: 'Modularity breaks complex systems into manageable, maintainable subsystems.',
      },
    ];

    return {
      title: `AI Quiz: ${subject} Practice`,
      subject: subject || 'General',
      questions: baseQuestions.slice(0, numQuestions),
      total_questions: Math.min(baseQuestions.length, numQuestions),
      source: 'Node.js Fallback Quiz Engine',
    };
  },

  generateQuestions: (text, difficulty = 'medium', count = 5) => {
    return {
      topic: 'Core Subject Concepts',
      difficulty,
      questions: [
        {
          id: 1,
          type: 'short_answer',
          difficulty: 'easy',
          question: `Define the fundamental components of the topic and state their key functions.`,
          model_answer_or_guidelines: 'Provide a concise 2-sentence definition covering role, mechanism, and practical utility.',
          marks: 2,
        },
        {
          id: 2,
          type: 'long_answer',
          difficulty: 'medium',
          question: `Explain the step-by-step working process and architecture described in the study material.`,
          model_answer_or_guidelines: 'Draw block diagram, explain input/process/output phases, and cite at least two advantages.',
          marks: 5,
        },
        {
          id: 3,
          type: 'exam_important',
          difficulty: 'hard',
          question: `University Exam Question: Analyze potential bottlenecks and failure conditions. What algorithms are used to mitigate them?`,
          model_answer_or_guidelines: 'Discuss concurrency, edge conditions, recovery mechanisms, and prevention strategies.',
          marks: 10,
        },
      ],
      total: 3,
      source: 'Node.js Fallback Question Engine',
    };
  },

  chat: (message) => {
    const msg = message.toLowerCase();
    let reply = `### 💡 StudyMind Academic Assistant\n\nYou asked about: **"${message}"**\n\nHere is a structured explanation:\n\n1. **Core Definition:** This is an essential concept in modern computer science and software development.\n2. **Mechanism:** It organizes workflows, enforces integrity rules, and optimizes resource execution.\n3. **Practical Tip:** Review related subject notes and take practice quizzes to test your understanding!\n\n*Feel free to paste your specific lecture notes to get instant summaries or quizzes!*`;

    if (msg.includes('normalization')) {
      reply = `### 📚 Database Normalization (DBMS)\n\nDatabase Normalization is the process of structuring relational tables to reduce redundancy and eliminate anomalies.\n\n- **1NF:** Atomic values, no repeating groups.\n- **2NF:** 1NF + no partial functional dependencies.\n- **3NF:** 2NF + no transitive functional dependencies.\n- **BCNF:** Strict 3NF where every determinant is a super key.`;
    } else if (msg.includes('process') && msg.includes('thread')) {
      reply = `### ⚙️ Process vs Thread (Operating Systems)\n\n- **Process:** An independent program in execution with its own virtual memory space and address registers. Context switching is slower.\n- **Thread:** A lightweight unit of execution within a process that shares the process's code, data, and resources, but has its own stack and registers.`;
    }

    return {
      reply,
      suggested_follow_ups: [
        'Generate a quiz on this topic',
        'Show 5-mark university exam questions',
        'Explain with real-world examples',
      ],
      detected_topic: 'Computer Science',
      source: 'Node.js Fallback Assistant',
    };
  },
};

class AIService {
  static async summarize(text, maxSentences = 3) {
    try {
      const response = await axios.post(
        `${AI_SERVICE_URL}/api/ai/summarize`,
        { text, max_sentences: maxSentences },
        { timeout: 6000 }
      );
      return response.data;
    } catch (error) {
      console.warn(`[AI Service Proxy] FastAPI unavailable (${error.message}). Using local Node.js fallback.`);
      return LocalJsFallback.summarize(text, maxSentences);
    }
  }

  static async generateQuiz(text, numQuestions = 5, subject = 'General') {
    try {
      const response = await axios.post(
        `${AI_SERVICE_URL}/api/ai/generate-quiz`,
        { text, num_questions: numQuestions, subject },
        { timeout: 6000 }
      );
      return response.data;
    } catch (error) {
      console.warn(`[AI Service Proxy] FastAPI unavailable (${error.message}). Using local Node.js fallback.`);
      return LocalJsFallback.generateQuiz(text, numQuestions, subject);
    }
  }

  static async generateQuestions(text, difficulty = 'medium', count = 6) {
    try {
      const response = await axios.post(
        `${AI_SERVICE_URL}/api/ai/generate-questions`,
        { text, difficulty, count },
        { timeout: 6000 }
      );
      return response.data;
    } catch (error) {
      console.warn(`[AI Service Proxy] FastAPI unavailable (${error.message}). Using local Node.js fallback.`);
      return LocalJsFallback.generateQuestions(text, difficulty, count);
    }
  }

  static async chat(message, history = [], context = null) {
    try {
      const response = await axios.post(
        `${AI_SERVICE_URL}/api/ai/chat`,
        { message, history, context },
        { timeout: 6000 }
      );
      return response.data;
    } catch (error) {
      console.warn(`[AI Service Proxy] FastAPI unavailable (${error.message}). Using local Node.js fallback.`);
      return LocalJsFallback.chat(message);
    }
  }

  static async recommendations(subjectsData) {
    try {
      const response = await axios.post(
        `${AI_SERVICE_URL}/api/ai/recommendations`,
        { subjects: subjectsData },
        { timeout: 6000 }
      );
      return response.data;
    } catch (error) {
      console.warn(`[AI Service Proxy] FastAPI unavailable (${error.message}). Using local Node.js fallback.`);
      return {
        overall_assessment: 'Keep revising your core subjects and practicing regular quizzes to maintain steady academic growth.',
        recommendations: [
          {
            id: 'rec-fallback-1',
            subject: 'DBMS',
            priority: 'high',
            title: 'Revise Normalization and SQL Transactions',
            message: 'Focus on 3NF and BCNF concepts to boost quiz scores.',
            recommended_topics: ['Normalization', 'ACID Properties', 'Indexes'],
            action_type: 'quiz_revision',
          },
        ],
        generated_at: new Date().toISOString(),
        source: 'Node.js Fallback Recommendation Engine',
      };
    }
  }
}

module.exports = AIService;
