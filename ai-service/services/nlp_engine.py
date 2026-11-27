import re
import math
from collections import Counter
from datetime import datetime
from typing import List, Dict, Any, Tuple

# Comprehensive English Stopwords List
STOPWORDS = {
    'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'aren\'t', 'as', 'at',
    'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'can', 'can\'t', 'cannot',
    'could', 'couldn\'t', 'did', 'didn\'t', 'do', 'does', 'doesn\'t', 'doing', 'don\'t', 'down', 'during', 'each',
    'few', 'for', 'from', 'further', 'had', 'hadn\'t', 'has', 'hasn\'t', 'have', 'haven\'t', 'having', 'he', 'he\'d',
    'he\'ll', 'he\'s', 'her', 'here', 'here\'s', 'hers', 'herself', 'him', 'himself', 'his', 'how', 'how\'s', 'i',
    'i\'d', 'i\'ll', 'i\'m', 'i\'ve', 'if', 'in', 'into', 'is', 'isn\'t', 'it', 'it\'s', 'its', 'itself', 'let\'s',
    'me', 'more', 'most', 'mustn\'t', 'my', 'myself', 'no', 'nor', 'not', 'of', 'off', 'on', 'once', 'only', 'or',
    'other', 'ought', 'our', 'ours', 'ourselves', 'out', 'over', 'own', 'same', 'shan\'t', 'she', 'she\'d', 'she\'ll',
    'she\'s', 'should', 'shouldn\'t', 'so', 'some', 'such', 'than', 'that', 'that\'s', 'the', 'their', 'theirs',
    'them', 'themselves', 'then', 'there', 'there\'s', 'these', 'they', 'they\'d', 'they\'ll', 'they\'re', 'they\'ve',
    'this', 'those', 'through', 'to', 'too', 'under', 'until', 'up', 'very', 'was', 'wasn\'t', 'we', 'we\'d', 'we\'ll',
    'we\'re', 'we\'ve', 'were', 'weren\'t', 'what', 'what\'s', 'when', 'when\'s', 'where', 'where\'s', 'which',
    'while', 'who', 'who\'s', 'whom', 'why', 'why\'s', 'with', 'won\'t', 'would', 'wouldn\'t', 'you', 'you\'d',
    'you\'ll', 'you\'re', 'you\'ve', 'your', 'yours', 'yourself', 'yourselves', 'also', 'thus', 'example', 'etc'
}

# Domain Knowledge Base for CS/Academic Concepts (Used for Assistant & Distractors)
ACADEMIC_KB: Dict[str, Dict[str, Any]] = {
    "normalization": {
        "title": "Database Normalization",
        "subject": "DBMS",
        "explanation": "Database Normalization is the process of organizing data in a relational database to minimize redundancy and prevent anomalies (Insertion, Update, and Deletion anomalies). It involves dividing large tables into smaller, related tables using Normal Forms like 1NF (atomic values), 2NF (removal of partial dependency), 3NF (removal of transitive dependency), and BCNF (Boyce-Codd Normal Form).",
        "key_points": [
            "1NF eliminates duplicate columns and ensures atomic values.",
            "2NF eliminates partial dependency (all non-key attributes depend on the full primary key).",
            "3NF eliminates transitive dependency (non-key attributes do not depend on other non-key attributes).",
            "BCNF is a stricter version of 3NF where for every X -> Y, X must be a super key."
        ],
        "related": ["1NF", "2NF", "3NF", "BCNF", "Primary Key", "Functional Dependency"]
    },
    "acid": {
        "title": "ACID Properties in DBMS",
        "subject": "DBMS",
        "explanation": "ACID properties ensure reliable processing of database transactions: Atomicity (all-or-nothing execution), Consistency (database moves from one valid state to another), Isolation (concurrent transactions execute independently without interference), and Durability (committed changes persist even after system crashes).",
        "key_points": [
            "Atomicity: Entire transaction completes or completely rolls back.",
            "Consistency: Preserves integrity constraints.",
            "Isolation: Concurrency control prevents dirty reads and phantom reads.",
            "Durability: WAL (Write-Ahead Logging) ensures permanence upon commit."
        ],
        "related": ["Transactions", "Concurrency Control", "Two-Phase Locking", "WAL"]
    },
    "process vs thread": {
        "title": "Process vs Thread",
        "subject": "Operating Systems",
        "explanation": "A process is an executing instance of a program with its own dedicated memory space, registers, and resources. A thread is a lightweight unit of execution within a process that shares the parent process's memory space, code, and global variables, but maintains its own stack, registers, and program counter.",
        "key_points": [
            "Processes are heavyweight with isolated virtual memory addresses.",
            "Threads are lightweight, have fast context switching, and share address space.",
            "Process communication requires IPC (pipes, sockets, shared memory).",
            "Thread communication can occur directly via shared memory variables."
        ],
        "related": ["Multithreading", "Context Switching", "IPC", "Deadlock"]
    },
    "deadlock": {
        "title": "Deadlocks in Operating Systems",
        "subject": "Operating Systems",
        "explanation": "A deadlock is a condition in a concurrent system where a set of processes are permanently blocked because each process holds a resource and waits for another resource held by another process in the same set. The four necessary Coffman conditions for deadlock are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.",
        "key_points": [
            "Mutual Exclusion: Resource can only be held by one process at a time.",
            "Hold and Wait: Process holds at least one resource while waiting for others.",
            "No Preemption: Resources cannot be forcibly taken from a process.",
            "Circular Wait: A closed chain of processes exists where each waits for the next.",
            "Handled via Banker's Algorithm (Avoidance), Detection & Recovery, or Prevention."
        ],
        "related": ["Banker's Algorithm", "Resource Allocation Graph", "Semaphores", "Mutex"]
    },
    "osi model": {
        "title": "OSI 7-Layer Model",
        "subject": "Computer Networks",
        "explanation": "The Open Systems Interconnection (OSI) model is a conceptual framework describing network communications in 7 hierarchical layers: 1. Physical (bits, cables), 2. Data Link (frames, MAC addresses), 3. Network (packets, IP routing), 4. Transport (segments, TCP/UDP, flow/error control), 5. Session (dialog management), 6. Presentation (syntax, encryption/compression), and 7. Application (HTTP, DNS, SMTP).",
        "key_points": [
            "Layer 7: Application (User interface, HTTP, FTP, DNS)",
            "Layer 4: Transport (End-to-end reliable delivery, TCP/UDP)",
            "Layer 3: Network (Logical addressing and routing, IP, ICMP)",
            "Layer 2: Data Link (Node-to-node framing and error detection, Ethernet, MAC)"
        ],
        "related": ["TCP/IP Model", "TCP vs UDP", "Routing Protocols", "Subnetting"]
    },
    "tcp vs udp": {
        "title": "TCP vs UDP",
        "subject": "Computer Networks",
        "explanation": "TCP (Transmission Control Protocol) is a connection-oriented, reliable transport protocol that uses a 3-way handshake (SYN, SYN-ACK, ACK), flow control, and retransmission for error-free delivery. UDP (User Datagram Protocol) is a connectionless, lightweight, and fast protocol with no delivery guarantees, ideal for real-time video streaming, gaming, and DNS lookups.",
        "key_points": [
            "TCP provides ordered, guaranteed byte-stream delivery with congestion control.",
            "UDP is low-latency, stateless, and packet-oriented (best-effort delivery).",
            "TCP header is 20-60 bytes; UDP header is fixed at 8 bytes."
        ],
        "related": ["Three-Way Handshake", "Flow Control", "Socket Programming", "Port Numbers"]
    },
    "rest api": {
        "title": "RESTful API Architecture",
        "subject": "Web Development",
        "explanation": "REST (Representational State Transfer) is an architectural style for building scalable web services over HTTP. Key principles include: Statelessness (each request contains all needed context), Client-Server separation, Uniform Interface (using standard HTTP verbs: GET, POST, PUT, DELETE, PATCH), Cacheability, and Layered Systems.",
        "key_points": [
            "GET: Retrieve resource representation without side effects (idempotent).",
            "POST: Create a new resource on the server.",
            "PUT: Replace an entire resource or create if non-existent (idempotent).",
            "DELETE: Remove a specified resource (idempotent).",
            "Uses JSON/XML as standard serialization formats with appropriate HTTP status codes."
        ],
        "related": ["HTTP Verbs", "JWT", "GraphQL", "Status Codes", "CRUD"]
    },
    "jwt": {
        "title": "JSON Web Token (JWT)",
        "subject": "Web Security",
        "explanation": "JWT is an open standard (RFC 7519) for securely transmitting information between parties as a compact, self-contained JSON object. A JWT consists of three parts separated by dots: Header (algorithm & token type), Payload (claims/user data), and Signature (verifies integrity using HMAC SHA256 or RSA).",
        "key_points": [
            "Structure: header.payload.signature encoded in Base64Url.",
            "Stateless authentication: Server verifies signature without querying session store.",
            "Often transmitted in the Authorization HTTP header as 'Bearer <token>'."
        ],
        "related": ["Authentication", "HMAC", "OAuth 2.0", "Bcrypt", "Cookies vs Tokens"]
    },
    "binary search tree": {
        "title": "Binary Search Tree (BST)",
        "subject": "Data Structures",
        "explanation": "A Binary Search Tree is a node-based binary tree data structure where each node has at most two children. For every node, all values in its left subtree are strictly less than the node's value, and all values in its right subtree are strictly greater. In-order traversal yields elements in sorted ascending order.",
        "key_points": [
            "Average time complexity: Search O(log n), Insert O(log n), Delete O(log n).",
            "Worst-case complexity (skewed tree): O(n).",
            "Balanced BST variants like AVL Trees and Red-Black Trees guarantee O(log n) worst case."
        ],
        "related": ["AVL Tree", "Red-Black Tree", "In-Order Traversal", "Binary Heap"]
    },
    "oop": {
        "title": "Object-Oriented Programming (OOP)",
        "subject": "Software Engineering",
        "explanation": "OOP is a programming paradigm based on the concept of 'objects' containing data (attributes) and code (methods). The four core pillars are: Encapsulation (bundling data and restricting direct access), Abstraction (hiding complex internal details), Inheritance (reusing characteristics of parent classes), and Polymorphism (ability of different classes to respond to the same interface).",
        "key_points": [
            "Encapsulation: Uses access specifiers (private, protected, public).",
            "Abstraction: Implemented via abstract classes and interfaces.",
            "Inheritance: Enables hierarchical classification and code reuse.",
            "Polymorphism: Static (method overloading) and Dynamic (method overriding)."
        ],
        "related": ["Design Patterns", "SOLID Principles", "Classes & Objects", "Interfaces"]
    }
}


class NLPEngine:
    """
    Robust local NLP & educational AI engine providing:
    - Extractive text summarization (Frequency/TF-IDF based)
    - Keyword & named concept extraction
    - Automatic MCQ Quiz generation with plausible distractors and explanations
    - Question generation (Short, Long, Exam Important)
    - Conversational Academic Assistant
    - Explainable Study Recommendation Engine
    """

    @staticmethod
    def clean_text(text: str) -> str:
        return re.sub(r'\s+', ' ', text).strip()

    @staticmethod
    def split_sentences(text: str) -> List[str]:
        # Split on sentence ending punctuation while avoiding common abbreviation splits
        text = NLPEngine.clean_text(text)
        if not text:
            return []
        raw_sentences = re.split(r'(?<=[.!?])\s+', text)
        sentences = [s.strip() for s in raw_sentences if len(s.strip()) > 10]
        return sentences if sentences else [text]

    @staticmethod
    def tokenize_words(text: str) -> List[str]:
        words = re.findall(r'[a-zA-Z0-9_\-\']+', text.lower())
        return [w for w in words if w not in STOPWORDS and len(w) > 2]

    @classmethod
    def extract_keywords(cls, text: str, top_n: int = 8) -> List[str]:
        words = cls.tokenize_words(text)
        if not words:
            return ["Core Concept", "Key Definition", "Overview"]

        # Word frequency
        counts = Counter(words)

        # Also extract multi-word capitalized phrases / proper academic terms
        phrases = re.findall(r'\b[A-Z][a-zA-Z]*(?:\s+[A-Z][a-zA-Z]*)+\b', text)
        phrase_counts = Counter([p.strip() for p in phrases if len(p.strip()) > 3])

        results = []
        for phrase, _ in phrase_counts.most_common(4):
            if phrase.lower() not in [r.lower() for r in results]:
                results.append(phrase)

        for word, _ in counts.most_common(top_n * 2):
            if len(results) >= top_n:
                break
            cap_word = word.capitalize()
            if cap_word.lower() not in [r.lower() for r in results]:
                results.append(cap_word)

        return results[:top_n]

    @classmethod
    def summarize(cls, text: str, max_sentences: int = 3) -> Dict[str, Any]:
        """Extractive summarization using word frequency scoring and positional weighting."""
        clean = cls.clean_text(text)
        sentences = cls.split_sentences(clean)

        if len(sentences) <= max_sentences:
            summary = " ".join(sentences)
            key_points = [s for s in sentences if len(s) > 15]
            if not key_points:
                key_points = [summary]
        else:
            words = cls.tokenize_words(clean)
            freq = Counter(words)
            max_freq = max(freq.values()) if freq else 1
            # Normalize frequencies
            normalized_freq = {w: count / max_freq for w, count in freq.items()}

            # Score sentences
            sentence_scores: List[Tuple[int, float, str]] = []
            for idx, sent in enumerate(sentences):
                sent_words = cls.tokenize_words(sent)
                if not sent_words:
                    continue
                score = sum(normalized_freq.get(w, 0) for w in sent_words) / (len(sent_words) ** 0.5)
                # First sentence bonus
                if idx == 0:
                    score *= 1.35
                elif idx == 1:
                    score *= 1.15
                sentence_scores.append((idx, score, sent))

            # Select top sentences
            top_scored = sorted(sentence_scores, key=lambda x: x[1], reverse=True)[:max_sentences]
            # Maintain chronological order
            top_in_order = sorted(top_scored, key=lambda x: x[0])
            summary = " ".join(item[2] for item in top_in_order)
            key_points = [item[2] for item in top_in_order]

        keywords = cls.extract_keywords(text, top_n=6)

        orig_words = len(text.split())
        summary_words = len(summary.split())
        reduction = round(max(0.0, (1 - (summary_words / max(1, orig_words)))) * 100, 1)

        return {
            "summary": summary,
            "key_points": key_points,
            "important_terms": keywords,
            "word_count_original": orig_words,
            "word_count_summary": summary_words,
            "reduction_percentage": reduction,
            "source": "StudyMind Local NLP Engine"
        }

    @classmethod
    def generate_quiz(cls, text: str, num_questions: int = 5, subject: str = "General") -> Dict[str, Any]:
        """Generates multiple choice questions with 4 distinct options, correct answer, and explanation."""
        clean = cls.clean_text(text)
        sentences = cls.split_sentences(clean)
        keywords = cls.extract_keywords(text, top_n=15)

        questions = []
        q_id = 1

        # Check if text matches known academic concepts
        for key, data in ACADEMIC_KB.items():
            if len(questions) >= num_questions:
                break
            if key in text.lower() or (subject and subject.lower() in data['subject'].lower()):
                # Create question from knowledge base
                pts = data['key_points']
                if pts:
                    target_point = pts[len(questions) % len(pts)]
                    correct = target_point.split(':')[0] if ':' in target_point else data['title']
                    distractors = [k.capitalize() for k in data['related'] if k.lower() != correct.lower()][:3]
                    while len(distractors) < 3:
                        distractors.append(f"Alternative {len(distractors) + 1}")

                    options = [correct] + distractors[:3]
                    # Deterministic rotation based on q_id
                    shift = q_id % 4
                    rotated_options = options[shift:] + options[:shift]

                    questions.append({
                        "id": q_id,
                        "question": f"Which of the following best describes the core mechanism of {data['title']} regarding: '{target_point}'?",
                        "options": rotated_options,
                        "correct_answer": correct,
                        "explanation": f"According to {data['subject']} principles: {data['explanation']}"
                    })
                    q_id += 1

        # Generate questions from raw sentences
        for sent in sentences:
            if len(questions) >= num_questions:
                break
            sent_words = cls.tokenize_words(sent)
            if len(sent_words) < 5:
                continue

            # Find the most significant word in this sentence
            target_candidates = [w for w in sent_words if w.capitalize() in keywords or len(w) > 5]
            if not target_candidates:
                continue
            target_word = target_candidates[0].capitalize()

            # Mask target word
            masked_sentence = re.sub(rf'\b{re.escape(target_word)}\b', '__________', sent, flags=re.IGNORECASE)
            if '__________' not in masked_sentence:
                continue

            # Distractors from other keywords or generic academic terms
            distractor_pool = [k for k in keywords if k.lower() != target_word.lower()]
            generic_distractors = ["Redundancy", "Abstraction", "Encapsulation", "Synchronization", "Serialization", "Optimization", "Normalization"]

            options_pool = [target_word]
            for d in distractor_pool + generic_distractors:
                if d not in options_pool and len(options_pool) < 4:
                    options_pool.append(d)

            while len(options_pool) < 4:
                options_pool.append(f"Factor {len(options_pool)}")

            # Rotate options
            shift = q_id % 4
            rotated_opts = options_pool[shift:] + options_pool[:shift]

            questions.append({
                "id": q_id,
                "question": f"Fill in the blank: {masked_sentence}",
                "options": rotated_opts,
                "correct_answer": target_word,
                "explanation": f"Correct sentence: {sent}"
            })
            q_id += 1

        # Fallback if text is very short
        if not questions:
            questions = [
                {
                    "id": 1,
                    "question": "What is the primary objective of the provided study material?",
                    "options": [
                        "Explaining core theoretical and practical principles",
                        "Listing non-functional hardware requirements",
                        "Providing unrelated administrative instructions",
                        "Outlining obsolete legacy specifications"
                    ],
                    "correct_answer": "Explaining core theoretical and practical principles",
                    "explanation": "The text focuses on educational concepts and key subject definitions."
                },
                {
                    "id": 2,
                    "question": f"Which term is highlighted as a fundamental concept in this topic?",
                    "options": [
                        keywords[0] if keywords else "Core Concept",
                        "Unrelated Process",
                        "Arbitrary Variable",
                        "Secondary Noise"
                    ],
                    "correct_answer": keywords[0] if keywords else "Core Concept",
                    "explanation": f"'{keywords[0] if keywords else 'Core Concept'}' is a primary keyword extracted from the text."
                }
            ]

        title = f"AI Quiz: {keywords[0] if keywords else 'Study Material'}"
        return {
            "title": title,
            "subject": subject or "Computer Science",
            "questions": questions,
            "total_questions": len(questions),
            "source": "StudyMind Local NLP Engine"
        }

    @classmethod
    def generate_questions(cls, text: str, difficulty: str = "medium", count: int = 6) -> Dict[str, Any]:
        """Generates Short-Answer, Long-Answer, and Exam-Important questions."""
        clean = cls.clean_text(text)
        sentences = cls.split_sentences(clean)
        keywords = cls.extract_keywords(text, top_n=10)

        main_topic = keywords[0] if keywords else "the Topic"
        questions = []
        q_id = 1

        # 1. Short Answer Questions (Easy/Medium)
        if difficulty in ["easy", "medium", "all"]:
            questions.append({
                "id": q_id,
                "type": "short_answer",
                "difficulty": "easy",
                "question": f"Define {main_topic} and state its primary purpose in this context.",
                "model_answer_or_guidelines": f"A standard definition highlighting the core function: {sentences[0] if sentences else 'Primary definition as stated in study notes.'}",
                "marks": 2
            })
            q_id += 1

            if len(keywords) > 1:
                questions.append({
                    "id": q_id,
                    "type": "short_answer",
                    "difficulty": "medium",
                    "question": f"Briefly explain the significance of '{keywords[1]}' with respect to {main_topic}.",
                    "model_answer_or_guidelines": f"Explain the role, characteristics, and practical application of {keywords[1]} based on the study text.",
                    "marks": 3
                })
                q_id += 1

        # 2. Long Answer / Analytical Questions (Medium/Hard)
        if difficulty in ["medium", "hard", "all"]:
            questions.append({
                "id": q_id,
                "type": "long_answer",
                "difficulty": "medium",
                "question": f"Describe the detailed working architecture and step-by-step mechanism of {main_topic}.",
                "model_answer_or_guidelines": "Structure answer with: Introduction, Block diagram/Architecture, Step-by-step workflow, Key Advantages and Real-world applications.",
                "marks": 5
            })
            q_id += 1

            if len(keywords) > 2:
                questions.append({
                    "id": q_id,
                    "type": "long_answer",
                    "difficulty": "hard",
                    "question": f"Critically compare '{main_topic}' and '{keywords[2]}'. Highlight their trade-offs, performance implications, and suitable use cases.",
                    "model_answer_or_guidelines": "Provide a tabular comparison covering: Definition, Complexity, Resource usage, Error tolerance, and Suitable industry scenarios.",
                    "marks": 8
                })
                q_id += 1

        # 3. Exam Important / Problem Solving
        if difficulty in ["hard", "all", "medium"] and len(questions) < count:
            questions.append({
                "id": q_id,
                "type": "exam_important",
                "difficulty": "hard",
                "question": f"University Exam Question: What are the common failure modes or anomalies associated with {main_topic}? How can they be prevented?",
                "model_answer_or_guidelines": "Discuss edge cases, concurrency/data anomalies, prevention algorithms (e.g., locking, normalization, error control), and practical validation techniques.",
                "marks": 10
            })
            q_id += 1

        # Fill remaining if count requested is higher
        for idx, sent in enumerate(sentences[1:4]):
            if len(questions) >= count:
                break
            if len(sent) > 25:
                questions.append({
                    "id": q_id,
                    "type": "short_answer" if idx % 2 == 0 else "long_answer",
                    "difficulty": difficulty if difficulty != "all" else "medium",
                    "question": f"Explain the conceptual meaning of this statement: '{sent[:80]}...'?",
                    "model_answer_or_guidelines": f"Contextual explanation referring to: {sent}",
                    "marks": 4 if idx % 2 == 0 else 6
                })
                q_id += 1

        return {
            "topic": main_topic,
            "difficulty": difficulty,
            "questions": questions[:count],
            "total": len(questions[:count]),
            "source": "StudyMind Local NLP Engine"
        }

    @classmethod
    def assistant_chat(cls, message: str, history: List[Dict[str, str]] = None, context: str = None) -> Dict[str, Any]:
        """Conversational Study Assistant with domain KB match, context QA, and structured responses."""
        msg_clean = message.strip().lower()

        # 1. Match with Academic KB
        for key, data in ACADEMIC_KB.items():
            if key in msg_clean or any(word in msg_clean.split() for word in key.split()):
                reply = (
                    f"### 📚 **{data['title']}** ({data['subject']})\n\n"
                    f"{data['explanation']}\n\n"
                    f"**🔑 Key Points to Remember:**\n"
                    + "\n".join([f"- {p}" for p in data['key_points']]) + "\n\n"
                    f"**💡 Related Concepts:** {', '.join(data['related'])}\n\n"
                    f"*Would you like me to generate a practice quiz or summarize your personal notes on this topic?*"
                )
                follow_ups = [
                    f"Generate a quiz on {data['title']}",
                    f"Explain 3NF vs BCNF in detail" if "normalization" in key else f"Important exam questions for {data['title']}",
                    f"Give real-world examples of {data['title']}"
                ]
                return {
                    "reply": reply,
                    "suggested_follow_ups": follow_ups,
                    "detected_topic": data['title'],
                    "source": "StudyMind Knowledge Base"
                }

        # 2. If user provides study context / text to answer from
        if context and len(context.strip()) > 30:
            summary_res = cls.summarize(context, max_sentences=3)
            reply = (
                f"Based on your provided study material:\n\n"
                f"**Summary:** {summary_res['summary']}\n\n"
                f"**Key Findings relevant to your query ('{message}'):**\n"
                + "\n".join([f"• {pt}" for pt in summary_res['key_points']]) + "\n\n"
                f"**Important Terms:** {', '.join(summary_res['important_terms'])}"
            )
            return {
                "reply": reply,
                "suggested_follow_ups": [
                    "Create a 5-question quiz from this text",
                    "List 3 important exam questions",
                    "Simplify this explanation further"
                ],
                "detected_topic": summary_res['important_terms'][0] if summary_res['important_terms'] else "Study Material",
                "source": "StudyMind Context NLP"
            }

        # 3. Handling Greeting & General Questions
        if any(greet in msg_clean for greet in ["hello", "hi", "hey", "who are you", "help"]):
            reply = (
                "👋 **Hello! I'm your StudyMind AI Assistant.**\n\n"
                "I can help you master your subjects with:\n"
                "- 📖 **Clear Concept Explanations** (DBMS, OS, Computer Networks, Data Structures, OOP, Web Tech, and more)\n"
                "- 📝 **Note Summarization** and Key Term Extraction\n"
                "- 🎯 **Interactive Quizzes** with instant scoring\n"
                "- ❓ **Exam Question Generation** (Short & Long Answers)\n"
                "- 📊 **Personalized Study Recommendations**\n\n"
                "Try asking: *'What is normalization in DBMS?'* or *'Explain TCP vs UDP'* or paste your syllabus notes!"
            )
            return {
                "reply": reply,
                "suggested_follow_ups": [
                    "What is normalization in DBMS?",
                    "Explain OSI model 7 layers",
                    "Difference between Process and Thread",
                    "What are ACID properties?"
                ],
                "detected_topic": "Introduction",
                "source": "StudyMind System"
            }

        # 4. General Educational Answering Heuristic
        extracted_keywords = cls.extract_keywords(message, top_n=3)
        lead_term = extracted_keywords[0] if extracted_keywords else "your topic"

        reply = (
            f"### 📘 Concept Breakdown: **{lead_term}**\n\n"
            f"Here is a structured overview of **{message}**:\n\n"
            f"1. **Core Concept:** {lead_term} plays a fundamental role in academic computing and engineering architectures.\n"
            f"2. **How It Works:** It establishes systematic rules and protocols to ensure high performance, security, and consistent execution.\n"
            f"3. **Practical Application:** Widely applied in software design patterns, database management, and network communication protocols.\n\n"
            f"💡 *Tip: You can use the Note Summarizer or Quiz Generator tab to generate custom flashcards and practice tests on {lead_term}.*"
        )

        return {
            "reply": reply,
            "suggested_follow_ups": [
                f"Generate a quiz on {lead_term}",
                f"Important 5-mark questions for {lead_term}",
                f"How does {lead_term} relate to Operating Systems and DBMS?"
            ],
            "detected_topic": lead_term,
            "source": "StudyMind Educational Assistant"
        }

    @classmethod
    def generate_recommendations(cls, subjects_data: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Analyzes student performance data across subjects and outputs explainable, prioritized recommendations.
        """
        if not subjects_data:
            return {
                "overall_assessment": "Welcome to StudyMind AI! Complete your first quiz and study session to receive personalized recommendations.",
                "recommendations": [
                    {
                        "id": "rec-init-1",
                        "subject": "General",
                        "priority": "medium",
                        "title": "Start with a Diagnostic Quiz",
                        "message": "Take a 5-question quiz in DBMS or Operating Systems to establish your baseline performance metrics.",
                        "recommended_topics": ["Database Normalization", "Process Scheduling", "OSI Model"],
                        "action_type": "practice"
                    }
                ],
                "generated_at": datetime.utcnow().isoformat(),
                "source": "StudyMind Recommendation Engine"
            }

        recommendations = []
        # Sort subjects by average score ascending (lowest score first)
        sorted_subjects = sorted(subjects_data, key=lambda x: x.get('average_score', 100))

        weakest = sorted_subjects[0]
        weak_score = weakest.get('average_score', 0)
        weak_sub = weakest.get('subject', 'Core Subject')

        # Rule 1: Low Score Warning (< 65%)
        if weak_score < 65:
            rec_topics = {
                "DBMS": ["Normalization (1NF, 2NF, 3NF, BCNF)", "ACID Properties & Transactions", "Indexing & Query Optimization"],
                "Operating Systems": ["Deadlock Detection (Banker's Algorithm)", "Process vs Threads", "Virtual Memory & Paging"],
                "Computer Networks": ["OSI 7 Layers vs TCP/IP", "TCP 3-Way Handshake", "Subnetting & IP Addressing"],
                "Data Structures": ["Binary Search Trees (BST)", "Graph Traversal (BFS/DFS)", "Dynamic Programming"],
                "Web Development": ["RESTful API Principles", "JWT Authentication", "Async JavaScript & Promises"]
            }.get(weak_sub, ["Core Fundamentals", "Revision Notes", "Practice Quizzes"])

            recommendations.append({
                "id": f"rec-{weak_sub.lower().replace(' ', '-')}-1",
                "subject": weak_sub,
                "priority": "high",
                "title": f"Priority Revision Needed: {weak_sub}",
                "message": f"Your average score in {weak_sub} is {weak_score:.1f}%, which is lower than your target benchmark (75%). Focus on conceptual clarity and repeat revision quizzes.",
                "recommended_topics": rec_topics,
                "action_type": "quiz_revision"
            })

        # Rule 2: Study Time Balance
        low_study_time_subs = [s for s in subjects_data if s.get('study_hours', 0) < 2.0]
        for s in low_study_time_subs[:2]:
            sub_name = s.get('subject', 'Subject')
            recommendations.append({
                "id": f"rec-time-{sub_name.lower().replace(' ', '-')}",
                "subject": sub_name,
                "priority": "medium",
                "title": f"Increase Dedicated Study Time for {sub_name}",
                "message": f"You have logged only {s.get('study_hours', 0):.1f} hours of study for {sub_name} this week. Allocating at least 45 minutes daily will reinforce retention.",
                "recommended_topics": ["Weekly Topic Review", "Flashcards Practice", "Summarize Key Notes"],
                "action_type": "study_time"
            })

        # Rule 3: High Performance Encouragement (> 80%)
        high_performers = [s for s in subjects_data if s.get('average_score', 0) >= 80]
        if high_performers:
            top_sub = high_performers[0].get('subject')
            recommendations.append({
                "id": f"rec-mastery-{top_sub.lower().replace(' ', '-')}",
                "subject": top_sub,
                "priority": "low",
                "title": f"Mastery Achieved in {top_sub}!",
                "message": f"Great job! Your {top_sub} average score is {high_performers[0].get('average_score', 0):.1f}%. Challenge yourself with Hard difficulty exam questions or move to advanced projects.",
                "recommended_topics": ["Advanced Problem Solving", "Real-world Implementations", "Mock University Exams"],
                "action_type": "practice"
            })

        overall = (
            f"Based on your performance across {len(subjects_data)} subjects, your primary focus should be revising '{weak_sub}'. "
            f"Consistent practice with the AI Quiz Generator will steadily improve your subject retention."
        )

        return {
            "overall_assessment": overall,
            "recommendations": recommendations,
            "generated_at": datetime.utcnow().isoformat(),
            "source": "StudyMind Recommendation Engine (Rule-based Explainable AI)"
        }
