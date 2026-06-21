PROMPT_TEMPLATES = {
    "explain_concept": (
        "Explain the following concept clearly and thoroughly, "
        "with examples where helpful:\n\n{text}"
    ),
    "summarize_text": (
        "Summarize the following text concisely while preserving "
        "all key points:\n\n{text}"
    ),
    "generate_quiz": (
        "Generate a quiz with 5 multiple-choice questions based on the "
        "following text. Include 4 options per question and clearly "
        "indicate the correct answer for each:\n\n{text}"
    ),
    "bullet_points": (
        "Convert the following text into clear, well-organized "
        "bullet points:\n\n{text}"
    ),
    "rewrite_professionally": (
        "Rewrite the following text in a professional, formal tone "
        "while preserving its original meaning:\n\n{text}"
    ),
    "explain_like_im_5": (
        "Explain the following concept in extremely simple terms, "
        "as if explaining to a 5-year-old:\n\n{text}"
    ),
    "generate_interview_questions": (
        "Based on the following text/topic, generate 10 relevant "
        "interview questions along with brief ideal answers:\n\n{text}"
    ),
    "generate_flashcards": (
        "Create flashcards from the following text. Format each "
        "flashcard as 'Q: ... A: ...' and generate as many as needed "
        "to cover the key concepts:\n\n{text}"
    ),
    "translate_text": (
        "Translate the following text into {target_language}. "
        "Preserve the original meaning and tone:\n\n{text}"
    ),
    "create_study_plan": (
        "Create a detailed, structured study plan based on the "
        "following topic/text. Include a timeline, milestones, and "
        "study tips:\n\n{text}"
    ),
}