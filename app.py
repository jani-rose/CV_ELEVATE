import os
import time
import json
import uuid
import logging
from flask import Flask, request, jsonify, render_template
from werkzeug.utils import secure_filename

# Import custom services
from services.pdf_service import extract_text_from_pdf
from services.prompt_service import load_prompt
from services.ai_service import AIService

# Configure Logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s [%(levelname)s] %(message)s',
    handlers=[
        logging.FileHandler("app.log", encoding="utf-8"),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger("cv_elevate")

app = Flask(__name__)

# Configure upload folder
UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'uploads')
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 32 * 1024 * 1024  # 32MB limit to allow double uploads in comparison

# Initialize AI Service
ai_service = AIService()

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/analyze', methods=['POST'])
def analyze_resume():
    start_time = time.time()
    logger.info("Received request for resume analysis.")

    # Check if file is present
    if 'resume' not in request.files:
        logger.error("No resume file uploaded.")
        return jsonify({'error': 'No resume file uploaded.'}), 400
    
    file = request.files['resume']
    target_role = request.form.get('role', '').strip()
    job_description = request.form.get('job_description', '').strip()
    tone = request.form.get('tone', 'Professional').strip()
    
    if not target_role:
        logger.error("Missing target job role.")
        return jsonify({'error': 'Target job role is required.'}), 400
        
    if file.filename == '':
        logger.error("No file selected.")
        return jsonify({'error': 'Selected file is empty.'}), 400
        
    if not file.filename.lower().endswith('.pdf'):
        logger.error(f"Unsupported file type: {file.filename}")
        return jsonify({'error': 'Only PDF resumes are supported.'}), 400
        
    filepath = None
    try:
        # Save resume file securely with a unique identifier
        filename = secure_filename(file.filename)
        unique_filename = f"{uuid.uuid4().hex}_{filename}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
        file.save(filepath)
        
        # Extract text from the PDF
        logger.info(f"Extracting text from resume: {filename}")
        resume_text = extract_text_from_pdf(filepath)
        
        if not resume_text:
            logger.error("PDF text extraction returned empty content.")
            return jsonify({'error': 'Failed to extract text from the PDF. It may be empty or password-protected.'}), 400
            
        # Load and render system prompt template
        logger.info("Loading resume analysis system prompt template...")
        system_prompt_template = load_prompt("resume_analysis.txt")
        system_prompt = system_prompt_template.replace("{tone}", tone)
        
        user_prompt = f"Resume Content:\n{resume_text}\n\nTarget Job Role: {target_role}\n"
        if job_description:
            user_prompt += f"Job Description:\n{job_description}\n"
        
        # Call AI service
        analysis_result = ai_service.run_analysis(system_prompt, user_prompt)
        
        # Standardize and sanitize structure to ensure UI compatibility
        if not isinstance(analysis_result, dict):
            analysis_result = {}
            
        # Validate match_score
        match_score = analysis_result.get("match_score", 0)
        try:
            match_score = int(match_score)
        except (ValueError, TypeError):
            match_score = 0
        analysis_result["match_score"] = match_score

        # Validate match_breakdown
        match_breakdown = analysis_result.get("match_breakdown", {})
        if not isinstance(match_breakdown, dict):
            match_breakdown = {}
        for k in ["keyword_match", "skills_match", "experience_match", "education_match"]:
            try:
                match_breakdown[k] = int(match_breakdown.get(k, 70))
            except (ValueError, TypeError):
                match_breakdown[k] = 70
        analysis_result["match_breakdown"] = match_breakdown

        # Validate ats_score
        ats_score = analysis_result.get("ats_score", 0)
        try:
            ats_score = int(ats_score)
        except (ValueError, TypeError):
            ats_score = 0
        analysis_result["ats_score"] = ats_score

        # Validate ats_metrics
        ats_metrics = analysis_result.get("ats_metrics", {})
        if not isinstance(ats_metrics, dict):
            ats_metrics = {}
        for m in ["keywords", "formatting", "action_verbs", "completeness"]:
            try:
                ats_metrics[m] = int(ats_metrics.get(m, 70))
            except (ValueError, TypeError):
                ats_metrics[m] = 70
        analysis_result["ats_metrics"] = ats_metrics

        # Validate section_scores
        section_scores = analysis_result.get("section_scores", {})
        if not isinstance(section_scores, dict):
            section_scores = {}
        for s in ["education", "skills", "projects", "experience", "achievements"]:
            try:
                section_scores[s] = int(section_scores.get(s, 5))
            except (ValueError, TypeError):
                section_scores[s] = 5
        analysis_result["section_scores"] = section_scores

        # Validate radar_metrics
        radar_metrics = analysis_result.get("radar_metrics", {})
        if not isinstance(radar_metrics, dict):
            radar_metrics = {}
        for r in ["technical_skills", "projects", "experience", "ats_readiness", "communication"]:
            try:
                radar_metrics[r] = int(radar_metrics.get(r, 70))
            except (ValueError, TypeError):
                radar_metrics[r] = 70
        analysis_result["radar_metrics"] = radar_metrics

        # Validate summary
        summary = analysis_result.get("summary")
        if not isinstance(summary, str):
            analysis_result["summary"] = str(summary) if summary is not None else ""

        # Standardize list fields
        for key in ["strengths", "weaknesses", "suggestions"]:
            val = analysis_result.get(key)
            if not isinstance(val, list):
                analysis_result[key] = [str(val)] if val is not None else []
            else:
                analysis_result[key] = [str(item) for item in val]

        # Validate missing_skills categorization
        missing_skills = analysis_result.get("missing_skills", {})
        if not isinstance(missing_skills, dict):
            # Fallback if AI returned a list
            if isinstance(missing_skills, list):
                missing_skills = {"Other": [str(item) for item in missing_skills]}
            else:
                missing_skills = {}
        
        categorized_skills = {}
        for cat in ["Frontend", "Backend", "DevOps", "Other"]:
            skills_list = missing_skills.get(cat, [])
            if not isinstance(skills_list, list):
                skills_list = [str(skills_list)] if skills_list is not None else []
            categorized_skills[cat] = [str(s) for s in skills_list]
        analysis_result["missing_skills"] = categorized_skills

        # Validate rewrite suggestions
        rewrites = analysis_result.get("rewrite_suggestions", [])
        if not isinstance(rewrites, list):
            rewrites = []
        valid_rewrites = []
        for rw in rewrites:
            if isinstance(rw, dict) and "current" in rw and "improved" in rw:
                valid_rewrites.append({
                    "current": str(rw.get("current")),
                    "improved": str(rw.get("improved")),
                    "reason": str(rw.get("reason", "Improves readability and shows impact."))
                })
        analysis_result["rewrite_suggestions"] = valid_rewrites

        # Standardize cover letter
        cover_letter = analysis_result.get("cover_letter")
        if not isinstance(cover_letter, str):
            analysis_result["cover_letter"] = str(cover_letter) if cover_letter is not None else ""

        # Validate interview questions (with suggestions)
        iqs = analysis_result.get("interview_questions")
        if iqs is None:
            # Check alternative keys
            for alt_key in ["interview_prep", "questions", "interviewQuestions", "interview_q_and_a"]:
                if alt_key in analysis_result:
                    iqs = analysis_result[alt_key]
                    break
        
        if not isinstance(iqs, list):
            iqs = []
        valid_iqs = []
        for iq in iqs:
            if isinstance(iq, dict):
                # Try to find the question key
                q_text = ""
                for q_key in ["question", "q", "question_text", "text"]:
                    if q_key in iq and iq[q_key]:
                        q_text = str(iq[q_key])
                        break
                
                # Try to find suggested answer key
                ans_text = "No suggested answer generated."
                for ans_key in ["suggested_answer", "answer", "suggestedAnswer", "a", "response"]:
                    if ans_key in iq and iq[ans_key]:
                        ans_text = str(iq[ans_key])
                        break
                
                # Try to find strategy hint key
                hint_text = "Highlight key details from your experience."
                for hint_key in ["answer_hint", "hint", "strategy", "strategy_hint", "response_strategy", "hint_text"]:
                    if hint_key in iq and iq[hint_key]:
                        hint_text = str(iq[hint_key])
                        break
                
                if q_text:
                    valid_iqs.append({
                        "question": q_text,
                        "suggested_answer": ans_text,
                        "answer_hint": hint_text
                    })
            elif isinstance(iq, str) and iq.strip():
                # If it's a string, treat it as a question without answer/hint
                valid_iqs.append({
                    "question": iq.strip(),
                    "suggested_answer": "No suggested answer generated.",
                    "answer_hint": "Highlight key details from your experience."
                })
        analysis_result["interview_questions"] = valid_iqs

        # Validate learning roadmap
        roadmap = analysis_result.get("roadmap", [])
        if not isinstance(roadmap, list):
            roadmap = []
        valid_roadmap = []
        for step in roadmap:
            if isinstance(step, dict) and "title" in step:
                resources = step.get("resources", [])
                if not isinstance(resources, list):
                    resources = [str(resources)] if resources is not None else []
                valid_roadmap.append({
                    "step": int(step.get("step", len(valid_roadmap) + 1)),
                    "title": str(step.get("title")),
                    "description": str(step.get("description", "")),
                    "resources": [str(r) for r in resources]
                })
        analysis_result["roadmap"] = valid_roadmap

        # Compute elapsed time
        elapsed = time.time() - start_time
        analysis_result["processing_time"] = round(elapsed, 2)
        logger.info(f"Resume analysis completed in {analysis_result['processing_time']} seconds.")

        return jsonify(analysis_result)
        
    except Exception as e:
        logger.error(f"Exception during resume analysis: {e}")
        error_msg = str(e)
        if "api_key" in error_msg.lower() or "authentication" in error_msg.lower():
            return jsonify({'error': 'Authentication failed: The configured Groq API key is invalid.'}), 500
        elif "rate_limit" in error_msg.lower() or "rate limit" in error_msg.lower():
            return jsonify({'error': 'Rate limit exceeded: Please wait a moment before trying again.'}), 429
        return jsonify({'error': f'An error occurred during analysis: {error_msg}'}), 500
        
    finally:
        # Securely remove temporary file
        if filepath and os.path.exists(filepath):
            try:
                os.remove(filepath)
            except Exception as e:
                logger.error(f"Failed to remove temporary file {filepath}: {e}")

@app.route('/compare', methods=['POST'])
def compare_resumes():
    start_time = time.time()
    logger.info("Received request for resume comparison.")

    # Check for V1 and V2 files
    if 'resume_v1' not in request.files or 'resume_v2' not in request.files:
        logger.error("Missing versioned resumes for comparison.")
        return jsonify({'error': 'Both Resume Version 1 and Resume Version 2 must be uploaded.'}), 400

    file1 = request.files['resume_v1']
    file2 = request.files['resume_v2']
    target_role = request.form.get('role', '').strip()
    job_description = request.form.get('job_description', '').strip()

    if not target_role:
        logger.error("Missing target job role in comparison.")
        return jsonify({'error': 'Target job role is required.'}), 400

    if file1.filename == '' or file2.filename == '':
        logger.error("Empty files received for comparison.")
        return jsonify({'error': 'Both uploaded resumes must not be empty.'}), 400

    if not file1.filename.lower().endswith('.pdf') or not file2.filename.lower().endswith('.pdf'):
        logger.error("Non-PDF resume uploads detected.")
        return jsonify({'error': 'Only PDF resumes are supported.'}), 400

    path1, path2 = None, None
    try:
        # Save resumes securely
        unique_fn1 = f"{uuid.uuid4().hex}_{secure_filename(file1.filename)}"
        unique_fn2 = f"{uuid.uuid4().hex}_{secure_filename(file2.filename)}"
        path1 = os.path.join(app.config['UPLOAD_FOLDER'], unique_fn1)
        path2 = os.path.join(app.config['UPLOAD_FOLDER'], unique_fn2)
        
        file1.save(path1)
        file2.save(path2)

        # Extract text from files
        logger.info("Extracting text from Resume Version 1...")
        text1 = extract_text_from_pdf(path1)
        logger.info("Extracting text from Resume Version 2...")
        text2 = extract_text_from_pdf(path2)

        if not text1 or not text2:
            logger.error("Failed text extraction from one or both PDF files.")
            return jsonify({'error': 'Could not extract text from one or both PDFs. Ensure they are not password protected.'}), 400

        # Load system template
        logger.info("Loading resume comparison system prompt template...")
        system_prompt = load_prompt("resume_comparison.txt")

        user_prompt = (
            f"Target Job Role: {target_role}\n"
        )
        if job_description:
            user_prompt += f"Job Description:\n{job_description}\n\n"
        
        user_prompt += f"=== RESUME VERSION 1 ===\n{text1}\n\n"
        user_prompt += f"=== RESUME VERSION 2 ===\n{text2}\n"

        # Query AI Service
        comparison_result = ai_service.run_analysis(system_prompt, user_prompt)

        # Validate structure
        if not isinstance(comparison_result, dict):
            comparison_result = {}

        # Validate v1_scores & v2_scores
        for version in ["v1_scores", "v2_scores"]:
            v_data = comparison_result.get(version, {})
            if not isinstance(v_data, dict):
                v_data = {}
            for s in ["ats_score", "match_score"]:
                try:
                    v_data[s] = int(v_data.get(s, 70))
                except (ValueError, TypeError):
                    v_data[s] = 70
            
            # metrics
            v_metrics = v_data.get("ats_metrics", {})
            if not isinstance(v_metrics, dict):
                v_metrics = {}
            for m in ["keywords", "formatting", "action_verbs", "completeness"]:
                try:
                    v_metrics[m] = int(v_metrics.get(m, 70))
                except (ValueError, TypeError):
                    v_metrics[m] = 70
            v_data["ats_metrics"] = v_metrics
            comparison_result[version] = v_data

        # Validate score changes
        changes = comparison_result.get("score_changes", {})
        if not isinstance(changes, dict):
            changes = {}
        for diff in ["ats_diff", "match_diff"]:
            try:
                changes[diff] = int(changes.get(diff, 0))
            except (ValueError, TypeError):
                changes[diff] = 0
        comparison_result["score_changes"] = changes

        # Better version string
        comparison_result["better_version"] = str(comparison_result.get("better_version", "Resume Version 2"))
        
        # Summary & Feedback
        comparison_result["comparison_summary"] = str(comparison_result.get("comparison_summary", ""))
        comparison_result["detailed_feedback"] = str(comparison_result.get("detailed_feedback", ""))

        # Lists
        for list_key in ["keyword_improvements", "missing_skills_resolved", "missing_skills_remaining"]:
            val = comparison_result.get(list_key)
            if not isinstance(val, list):
                comparison_result[list_key] = [str(val)] if val is not None else []
            else:
                comparison_result[list_key] = [str(item) for item in val]

        elapsed = time.time() - start_time
        comparison_result["processing_time"] = round(elapsed, 2)
        logger.info(f"Comparison completed in {comparison_result['processing_time']} seconds.")

        return jsonify(comparison_result)

    except Exception as e:
        logger.error(f"Exception during comparison analysis: {e}")
        return jsonify({'error': f'An error occurred during comparison: {str(e)}'}), 500

    finally:
        # Securely clean up files
        for p in [path1, path2]:
            if p and os.path.exists(p):
                try:
                    os.remove(p)
                except Exception as e:
                    logger.error(f"Failed to remove comparison temporary file {p}: {e}")

if __name__ == '__main__':
    app.run(debug=True)