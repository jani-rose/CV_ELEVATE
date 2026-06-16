document.addEventListener('DOMContentLoaded', () => {
    // --- Theme Switching Subsystem ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeDarkIcon = document.getElementById('theme-toggle-dark-icon');
    const themeLightIcon = document.getElementById('theme-toggle-light-icon');
    const themeToggleText = document.getElementById('theme-toggle-text');

    // Load initial theme from localStorage
    const savedTheme = localStorage.getItem('cv_elevate_theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeDarkIcon.style.display = 'none';
        themeLightIcon.style.display = 'inline-block';
        themeToggleText.textContent = 'Dark Mode';
    }

    themeToggleBtn.addEventListener('click', () => {
        const isLight = document.body.classList.toggle('light-mode');
        localStorage.setItem('cv_elevate_theme', isLight ? 'light' : 'dark');
        
        if (isLight) {
            themeDarkIcon.style.display = 'none';
            themeLightIcon.style.display = 'inline-block';
            themeToggleText.textContent = 'Dark Mode';
        } else {
            themeDarkIcon.style.display = 'inline-block';
            themeLightIcon.style.display = 'none';
            themeToggleText.textContent = 'Light Mode';
        }
        
        // Re-draw radar chart to apply correct grid colors if chart exists
        if (radarChartInstance) {
            drawRadarChart(lastRadarMetrics);
        }
    });

    // --- Tab Navigation Subsystem ---
    const tabSingle = document.getElementById('tab-single');
    const tabCompare = document.getElementById('tab-compare');
    const contentSingle = document.getElementById('content-single');
    const contentCompare = document.getElementById('content-compare');
    const toneFormGroup = document.getElementById('tone-form-group');
    const btnText = document.getElementById('btn-text');

    let activeTab = 'single'; // 'single' or 'compare'

    tabSingle.addEventListener('click', () => switchTab('single'));
    tabCompare.addEventListener('click', () => switchTab('compare'));

    function switchTab(tab) {
        activeTab = tab;
        if (tab === 'single') {
            tabSingle.classList.add('active');
            tabCompare.classList.remove('active');
            contentSingle.classList.add('active');
            contentCompare.classList.remove('active');
            toneFormGroup.style.display = 'flex';
            btnText.textContent = 'Analyze Resume & Generate Cover Letter';
        } else {
            tabSingle.classList.remove('active');
            tabCompare.classList.add('active');
            contentSingle.classList.remove('active');
            contentCompare.classList.add('active');
            toneFormGroup.style.display = 'none';
            btnText.textContent = 'Compare Resumes & Analyze Upgrades';
        }
    }

    // --- DOM Elements ---
    const uploadZone = document.getElementById('upload-zone');
    const resumeInput = document.getElementById('resume-input');
    const filePreview = document.getElementById('file-preview');
    const fileNameEl = document.getElementById('file-name');
    const fileSizeEl = document.getElementById('file-size');
    const removeFileBtn = document.getElementById('remove-file');
    
    // Comparison upload elements
    const uploadZoneV1 = document.getElementById('upload-zone-v1');
    const resumeInputV1 = document.getElementById('resume-input-v1');
    const filePreviewV1 = document.getElementById('file-preview-v1');
    const fileNameV1El = document.getElementById('file-name-v1');
    const fileSizeV1El = document.getElementById('file-size-v1');
    const removeFileV1Btn = document.getElementById('remove-file-v1');

    const uploadZoneV2 = document.getElementById('upload-zone-v2');
    const resumeInputV2 = document.getElementById('resume-input-v2');
    const filePreviewV2 = document.getElementById('file-preview-v2');
    const fileNameV2El = document.getElementById('file-name-v2');
    const fileSizeV2El = document.getElementById('file-size-v2');
    const removeFileV2Btn = document.getElementById('remove-file-v2');

    const targetRoleInput = document.getElementById('target-role');
    const jobDescriptionInput = document.getElementById('job-description');
    const toneOptions = document.querySelectorAll('input[name="tone"]');
    const toneLabels = document.querySelectorAll('.tone-option');
    const analyzeBtn = document.getElementById('analyze-btn');
    const loadingOverlay = document.getElementById('loading-overlay');
    const stepItems = document.querySelectorAll('.step-item');
    const toast = document.getElementById('toast');
    
    // Single Results Dashboard Elements
    const resultsDashboard = document.getElementById('results-dashboard');
    const scoreCircle = document.getElementById('score-circle');
    const scoreNumber = document.getElementById('score-number');
    const atsScoreCircle = document.getElementById('ats-score-circle');
    const atsScoreNumber = document.getElementById('ats-score-number');
    const roleBadge = document.getElementById('role-badge');
    const matchRoleTitle = document.getElementById('match-role-title');
    
    // Detailed Match Breakdown progress
    const matchKeywordsVal = document.getElementById('match-keywords-val');
    const matchKeywordsBar = document.getElementById('match-keywords-bar');
    const matchSkillsVal = document.getElementById('match-skills-val');
    const matchSkillsBar = document.getElementById('match-skills-bar');
    const matchExpVal = document.getElementById('match-exp-val');
    const matchExpBar = document.getElementById('match-exp-bar');
    const matchEduVal = document.getElementById('match-edu-val');
    const matchEduBar = document.getElementById('match-edu-bar');

    const strengthsList = document.getElementById('strengths-list');
    const weaknessesList = document.getElementById('weaknesses-list');
    const suggestionsList = document.getElementById('suggestions-list');
    const missingSkillsContainer = document.getElementById('missing-skills-container');
    const coverLetterBody = document.getElementById('cover-letter-body');
    const copyBtn = document.getElementById('copy-btn');
    const downloadPdfBtn = document.getElementById('download-pdf-btn');
    const downloadDocxBtn = document.getElementById('download-docx-btn');
    const resetBtn = document.getElementById('reset-btn');

    // Professional Summary & Roadmap elements
    const summaryTextBody = document.getElementById('summary-text-body');
    const copySummaryBtn = document.getElementById('copy-summary-btn');
    const roadmapTimeline = document.getElementById('roadmap-timeline');

    // Full Report Downloads
    const downloadFullPdfBtn = document.getElementById('download-full-pdf');
    const downloadFullDocxBtn = document.getElementById('download-full-docx');

    // ATS Metrics Progress Bars
    const metricKeywordsVal = document.getElementById('metric-keywords-val');
    const metricKeywordsBar = document.getElementById('metric-keywords-bar');
    const metricFormattingVal = document.getElementById('metric-formatting-val');
    const metricFormattingBar = document.getElementById('metric-formatting-bar');
    const metricActionVerbsVal = document.getElementById('metric-action-verbs-val');
    const metricActionVerbsBar = document.getElementById('metric-action-verbs-bar');
    const metricCompletenessVal = document.getElementById('metric-completeness-val');
    const metricCompletenessBar = document.getElementById('metric-completeness-bar');

    // Section Evaluation Progress Bars
    const scoreEduVal = document.getElementById('score-edu-val');
    const scoreEduBar = document.getElementById('score-edu-bar');
    const scoreSkillsVal = document.getElementById('score-skills-val');
    const scoreSkillsBar = document.getElementById('score-skills-bar');
    const scoreProjectsVal = document.getElementById('score-projects-val');
    const scoreProjectsBar = document.getElementById('score-projects-bar');
    const scoreExpVal = document.getElementById('score-exp-val');
    const scoreExpBar = document.getElementById('score-exp-bar');
    const scoreAchVal = document.getElementById('score-ach-val');
    const scoreAchBar = document.getElementById('score-ach-bar');

    // Rewrite Suggestions & Interview accordion
    const rewritesList = document.getElementById('rewrites-list');
    const interviewQuestionsAccordion = document.getElementById('interview-questions-accordion');

    // History elements
    const recentAnalysesSection = document.getElementById('recent-analyses-section');
    const historyList = document.getElementById('history-list');

    // Comparison Dashboard Elements
    const comparisonDashboard = document.getElementById('comparison-dashboard');
    const betterVersionTitle = document.getElementById('better-version-title');
    const comparisonSummaryText = document.getElementById('comparison-summary-text');
    const compDetailedFeedbackBody = document.getElementById('comp-detailed-feedback-body');
    const compKeywordImprovementsList = document.getElementById('comp-keyword-improvements-list');
    const compResolvedSkillsTags = document.getElementById('comp-resolved-skills-tags');
    const compRemainingSkillsTags = document.getElementById('comp-remaining-skills-tags');
    const resetCompBtn = document.getElementById('reset-comp-btn');

    // Comparison side-by-side circular indicators & meters
    const compV1Match = document.getElementById('comp-v1-match');
    const compV2Match = document.getElementById('comp-v2-match');
    const compV1AtsCircle = document.getElementById('comp-v1-ats-circle');
    const compV2AtsCircle = document.getElementById('comp-v2-ats-circle');
    const compV1AtsNumber = document.getElementById('comp-v1-ats-number');
    const compV2AtsNumber = document.getElementById('comp-v2-ats-number');

    const compV1Keywords = document.getElementById('comp-v1-keywords');
    const compV1Formatting = document.getElementById('comp-v1-formatting');
    const compV1Verbs = document.getElementById('comp-v1-verbs');
    const compV1Completeness = document.getElementById('comp-v1-completeness');

    const compV1KeywordsBar = document.getElementById('comp-v1-keywords-bar');
    const compV1FormattingBar = document.getElementById('comp-v1-formatting-bar');
    const compV1VerbsBar = document.getElementById('comp-v1-verbs-bar');
    const compV1CompletenessBar = document.getElementById('comp-v1-completeness-bar');

    const compV2Keywords = document.getElementById('comp-v2-keywords');
    const compV2Formatting = document.getElementById('comp-v2-formatting');
    const compV2Verbs = document.getElementById('comp-v2-verbs');
    const compV2Completeness = document.getElementById('comp-v2-completeness');

    const compV2KeywordsBar = document.getElementById('comp-v2-keywords-bar');
    const compV2FormattingBar = document.getElementById('comp-v2-formatting-bar');
    const compV2VerbsBar = document.getElementById('comp-v2-verbs-bar');
    const compV2CompletenessBar = document.getElementById('comp-v2-completeness-bar');

    // Selected files cache
    let selectedFile = null;
    let selectedFileV1 = null;
    let selectedFileV2 = null;

    let radarChartInstance = null;
    let lastRadarMetrics = null;
    let lastSingleAnalysisData = null; // Store for exporting complete analysis report

    // Load history on startup
    initializeMockHistory();
    loadHistoryUI();

    // --- Tone Selection Active Styling ---
    toneOptions.forEach(radio => {
        radio.addEventListener('change', () => {
            toneLabels.forEach(label => label.classList.remove('active'));
            radio.closest('.tone-option').classList.add('active');
        });
    });

    // --- File Drag and Drop / Input Event Listeners (Single) ---
    uploadZone.addEventListener('click', () => resumeInput.click());
    resumeInput.addEventListener('change', (e) => handleFileSelect(e.target.files[0], 'single'));

    setupDragDrop(uploadZone, (file) => handleFileSelect(file, 'single'));
    removeFileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        resetFileSelection('single');
    });

    // --- Comparison Upload Event Listeners ---
    uploadZoneV1.addEventListener('click', () => resumeInputV1.click());
    resumeInputV1.addEventListener('change', (e) => handleFileSelect(e.target.files[0], 'v1'));
    setupDragDrop(uploadZoneV1, (file) => handleFileSelect(file, 'v1'));
    removeFileV1Btn.addEventListener('click', (e) => {
        e.stopPropagation();
        resetFileSelection('v1');
    });

    uploadZoneV2.addEventListener('click', () => resumeInputV2.click());
    resumeInputV2.addEventListener('change', (e) => handleFileSelect(e.target.files[0], 'v2'));
    setupDragDrop(uploadZoneV2, (file) => handleFileSelect(file, 'v2'));
    removeFileV2Btn.addEventListener('click', (e) => {
        e.stopPropagation();
        resetFileSelection('v2');
    });

    function setupDragDrop(zone, onFileDrop) {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.classList.add('dragover');
        });
        zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('dragover');
            if (e.dataTransfer.files.length > 0) {
                onFileDrop(e.dataTransfer.files[0]);
            }
        });
    }

    function handleFileSelect(file, mode) {
        if (!file) return;
        if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
            showToast('Please upload PDF format only.', 'error');
            return;
        }

        if (mode === 'single') {
            selectedFile = file;
            fileNameEl.textContent = file.name;
            fileSizeEl.textContent = formatBytes(file.size);
            filePreview.style.display = 'flex';
            toggleZonePlaceholder(uploadZone, false);
        } else if (mode === 'v1') {
            selectedFileV1 = file;
            fileNameV1El.textContent = file.name;
            fileSizeV1El.textContent = formatBytes(file.size);
            filePreviewV1.style.display = 'flex';
            toggleZonePlaceholder(uploadZoneV1, false);
        } else if (mode === 'v2') {
            selectedFileV2 = file;
            fileNameV2El.textContent = file.name;
            fileSizeV2El.textContent = formatBytes(file.size);
            filePreviewV2.style.display = 'flex';
            toggleZonePlaceholder(uploadZoneV2, false);
        }
    }

    function resetFileSelection(mode) {
        if (mode === 'single') {
            selectedFile = null;
            resumeInput.value = '';
            filePreview.style.display = 'none';
            toggleZonePlaceholder(uploadZone, true);
        } else if (mode === 'v1') {
            selectedFileV1 = null;
            resumeInputV1.value = '';
            filePreviewV1.style.display = 'none';
            toggleZonePlaceholder(uploadZoneV1, true);
        } else if (mode === 'v2') {
            selectedFileV2 = null;
            resumeInputV2.value = '';
            filePreviewV2.style.display = 'none';
            toggleZonePlaceholder(uploadZoneV2, true);
        }
    }

    function toggleZonePlaceholder(zone, show) {
        const icon = zone.querySelector('.upload-icon');
        const text = zone.querySelector('.upload-text');
        const hint = zone.querySelector('.upload-hint');
        if (show) {
            icon.style.display = 'flex';
            text.style.display = 'block';
            hint.style.display = 'block';
        } else {
            icon.style.display = 'none';
            text.style.display = 'none';
            hint.style.display = 'none';
        }
    }

    function formatBytes(bytes, decimals = 2) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }

    // --- Form Submit and AI Call ---
    analyzeBtn.addEventListener('click', async () => {
        const targetRole = targetRoleInput.value.trim();
        const jobDescription = jobDescriptionInput.value.trim();
        
        if (!targetRole) {
            showToast('Please enter the target job role.', 'error');
            targetRoleInput.focus();
            return;
        }

        if (activeTab === 'single') {
            if (!selectedFile) {
                showToast('Please upload your resume in PDF format.', 'error');
                return;
            }

            let tone = 'Professional';
            toneOptions.forEach(opt => {
                if (opt.checked) tone = opt.value;
            });

            const formData = new FormData();
            formData.append('resume', selectedFile);
            formData.append('role', targetRole);
            formData.append('job_description', jobDescription);
            formData.append('tone', tone);

            loadingOverlay.style.display = 'flex';
            const stopLoadingAnimation = startProgressTimeline(false);

            try {
                const response = await fetch('/analyze', {
                    method: 'POST',
                    body: formData
                });
                const data = await response.json();
                if (!response.ok) {
                    throw new Error(data.error || 'Server returned an error.');
                }
                stopLoadingAnimation(true, () => {
                    lastSingleAnalysisData = data;
                    renderResults(data, targetRole, true);
                });
            } catch (error) {
                console.error(error);
                stopLoadingAnimation(false, () => {
                    showToast(error.message || 'An error occurred during resume analysis.', 'error');
                });
            }
        } else {
            // Comparison mode
            if (!selectedFileV1 || !selectedFileV2) {
                showToast('Please upload both Resume Version 1 and Resume Version 2.', 'error');
                return;
            }

            const formData = new FormData();
            formData.append('resume_v1', selectedFileV1);
            formData.append('resume_v2', selectedFileV2);
            formData.append('role', targetRole);
            formData.append('job_description', jobDescription);

            loadingOverlay.style.display = 'flex';
            const stopLoadingAnimation = startProgressTimeline(true);

            try {
                const response = await fetch('/compare', {
                    method: 'POST',
                    body: formData
                });
                const data = await response.json();
                if (!response.ok) {
                    throw new Error(data.error || 'Server comparison failed.');
                }
                stopLoadingAnimation(true, () => {
                    renderComparison(data, targetRole);
                });
            } catch (error) {
                console.error(error);
                stopLoadingAnimation(false, () => {
                    showToast(error.message || 'An error occurred during comparison analysis.', 'error');
                });
            }
        }
    });

    // --- Loading Overlay and Timings ---
    function startProgressTimeline(isCompare = false) {
        stepItems.forEach((step, idx) => {
            step.className = 'step-item';
            const icon = step.querySelector('.step-icon');
            icon.innerHTML = `<span style="font-weight: bold;">${idx + 1}</span>`;
        });
        
        const textElements = [
            stepItems[0].querySelector('span'),
            stepItems[1].querySelector('span'),
            stepItems[2].querySelector('span'),
            stepItems[3].querySelector('span')
        ];

        if (isCompare) {
            textElements[0].textContent = "Extracting text from V1 & V2 PDFs...";
            textElements[1].textContent = "Comparing keyword adjustments...";
            textElements[2].textContent = "Running rating evaluations...";
            textElements[3].textContent = "Formatting comparative upgrade report...";
        } else {
            textElements[0].textContent = "Extracting PDF text content...";
            textElements[1].textContent = "Evaluating match score for role...";
            textElements[2].textContent = "Analyzing strengths & suggestions...";
            textElements[3].textContent = "Tailoring professional cover letter...";
        }

        let currentStep = 0;
        const updateStepsUI = () => {
            stepItems.forEach((step, idx) => {
                const icon = step.querySelector('.step-icon');
                if (idx < currentStep) {
                    step.className = 'step-item completed';
                    icon.innerHTML = `
                        <svg viewBox="0 0 20 20" fill="currentColor" style="width: 18px; height: 18px;">
                            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l5-5z" clip-rule="evenodd" />
                        </svg>`;
                } else if (idx === currentStep) {
                    step.className = 'step-item active';
                    icon.innerHTML = `
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="width: 16px; height: 16px; animation: spin 1s linear infinite;">
                            <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.15)"></circle>
                            <path d="M4 12a8 8 0 0 1 8-8" stroke-linecap="round"></path>
                        </svg>`;
                } else {
                    step.className = 'step-item';
                    icon.innerHTML = `<span style="font-weight: bold;">${idx + 1}</span>`;
                }
            });
        };

        updateStepsUI();

        const stepInterval = setInterval(() => {
            if (currentStep < 3) {
                currentStep++;
                updateStepsUI();
            }
        }, 1800);

        return function stop(success, callback) {
            clearInterval(stepInterval);
            if (success) {
                currentStep = 4;
                updateStepsUI();
                setTimeout(() => {
                    loadingOverlay.style.display = 'none';
                    if (callback) callback();
                }, 600);
            } else {
                loadingOverlay.style.display = 'none';
                if (callback) callback();
            }
        };
    }

    // --- Render Single Results Dashboard ---
    function renderResults(data, role, saveHistory = true) {
        comparisonDashboard.classList.remove('visible');
        resultsDashboard.classList.add('visible');

        // Show Processing Badge
        const procTime = parseFloat(data.processing_time) || 0;
        document.getElementById('processing-time-val').textContent = procTime.toFixed(1);
        document.getElementById('processing-badge').style.display = 'inline-flex';

        roleBadge.textContent = role;
        matchRoleTitle.textContent = `Match Analysis: ${role}`;

        populateList(strengthsList, data.strengths);
        populateList(weaknessesList, data.weaknesses);
        populateList(suggestionsList, data.suggestions);

        // Categorized Missing Skills
        missingSkillsContainer.innerHTML = '';
        let hasSkills = false;
        const missingObj = data.missing_skills || {};
        for (const cat in missingObj) {
            const list = missingObj[cat];
            if (list && list.length > 0) {
                hasSkills = true;
                const groupDiv = document.createElement('div');
                groupDiv.className = 'skills-category-group';
                
                const title = document.createElement('div');
                title.className = 'skills-category-title';
                title.textContent = cat;
                groupDiv.appendChild(title);

                const tagsContainer = document.createElement('div');
                tagsContainer.className = 'skills-tags';

                list.forEach(skill => {
                    const tag = document.createElement('span');
                    tag.className = 'skill-tag';
                    tag.textContent = skill;
                    tagsContainer.appendChild(tag);
                });
                groupDiv.appendChild(tagsContainer);
                missingSkillsContainer.appendChild(groupDiv);
            }
        }
        if (!hasSkills) {
            missingSkillsContainer.innerHTML = '<p style="color: var(--text-muted); font-size: 0.95rem;">No critical missing skills identified!</p>';
        }

        // Summary box
        summaryTextBody.textContent = data.summary || '';

        // Animate circular gauges
        animateCircularGauge(scoreCircle, scoreNumber, parseInt(data.match_score) || 0);
        animateCircularGauge(atsScoreCircle, atsScoreNumber, parseInt(data.ats_score) || 0);

        // Detailed Match progress
        const breakdown = data.match_breakdown || { keyword_match: 70, skills_match: 70, experience_match: 70, education_match: 70 };
        matchKeywordsVal.textContent = `${breakdown.keyword_match}%`;
        matchSkillsVal.textContent = `${breakdown.skills_match}%`;
        matchExpVal.textContent = `${breakdown.experience_match}%`;
        matchEduVal.textContent = `${breakdown.education_match}%`;

        setTimeout(() => {
            matchKeywordsBar.style.width = `${breakdown.keyword_match}%`;
            matchSkillsBar.style.width = `${breakdown.skills_match}%`;
            matchExpBar.style.width = `${breakdown.experience_match}%`;
            matchEduBar.style.width = `${breakdown.education_match}%`;
        }, 100);

        // ATS Breakdown Progress
        const metrics = data.ats_metrics || { keywords: 70, formatting: 70, action_verbs: 70, completeness: 70 };
        metricKeywordsVal.textContent = `${metrics.keywords}%`;
        metricFormattingVal.textContent = `${metrics.formatting}%`;
        metricActionVerbsVal.textContent = `${metrics.action_verbs}%`;
        metricCompletenessVal.textContent = `${metrics.completeness}%`;
        
        setTimeout(() => {
            metricKeywordsBar.style.width = `${metrics.keywords}%`;
            metricFormattingBar.style.width = `${metrics.formatting}%`;
            metricActionVerbsBar.style.width = `${metrics.action_verbs}%`;
            metricCompletenessBar.style.width = `${metrics.completeness}%`;
        }, 120);

        // Section evaluation progress
        const secScores = data.section_scores || { education: 5, skills: 5, projects: 5, experience: 5, achievements: 5 };
        scoreEduVal.textContent = `${secScores.education}/10`;
        scoreSkillsVal.textContent = `${secScores.skills}/10`;
        scoreProjectsVal.textContent = `${secScores.projects}/10`;
        scoreExpVal.textContent = `${secScores.experience}/10`;
        scoreAchVal.textContent = `${secScores.achievements}/10`;

        setTimeout(() => {
            scoreEduBar.style.width = `${secScores.education * 10}%`;
            scoreSkillsBar.style.width = `${secScores.skills * 10}%`;
            scoreProjectsBar.style.width = `${secScores.projects * 10}%`;
            scoreExpBar.style.width = `${secScores.experience * 10}%`;
            scoreAchBar.style.width = `${secScores.achievements * 10}%`;
        }, 150);

        // Draw Chart.js Radar
        lastRadarMetrics = data.radar_metrics || { technical_skills: 70, projects: 70, experience: 70, ats_readiness: 70, communication: 70 };
        drawRadarChart(lastRadarMetrics);

        // Bullet point rewrites
        rewritesList.innerHTML = '';
        if (data.rewrite_suggestions && data.rewrite_suggestions.length > 0) {
            data.rewrite_suggestions.forEach(rw => {
                const rewriteItem = document.createElement('div');
                rewriteItem.className = 'rewrite-item';
                rewriteItem.innerHTML = `
                    <div class="rewrite-comparison">
                        <div class="rewrite-box original">
                            <span class="rewrite-box-label">Current Phrasing</span>
                            <span>${escapeHTML(rw.current)}</span>
                        </div>
                        <div class="rewrite-arrow">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px;">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                        </div>
                        <div class="rewrite-box improved">
                            <span class="rewrite-box-label">AI-Optimized Version</span>
                            <span>${escapeHTML(rw.improved)}</span>
                        </div>
                    </div>
                    <div class="rewrite-reason">
                        <strong>Why this works:</strong> ${escapeHTML(rw.reason)}
                    </div>
                `;
                rewritesList.appendChild(rewriteItem);
            });
        } else {
            rewritesList.innerHTML = '<p style="color: var(--text-muted); font-size: 0.95rem;">No specific rewrite suggestions identified.</p>';
        }

        // Interview accordion
        interviewQuestionsAccordion.innerHTML = '';
        if (data.interview_questions && data.interview_questions.length > 0) {
            data.interview_questions.forEach((iq, index) => {
                const accordionItem = document.createElement('div');
                accordionItem.className = 'accordion-item';
                accordionItem.innerHTML = `
                    <div class="accordion-header">
                        <span>${index + 1}. ${escapeHTML(iq.question)}</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="accordion-icon">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </div>
                    <div class="accordion-body">
                        <div class="accordion-content">
                            <div class="accordion-suggested-answer">
                                <strong>Suggested Answer:</strong><br/>
                                ${escapeHTML(iq.suggested_answer)}
                            </div>
                            <div class="accordion-strategy-hint">
                                <strong>Response Strategy:</strong><br/>
                                ${escapeHTML(iq.answer_hint)}
                            </div>
                        </div>
                    </div>
                `;
                const header = accordionItem.querySelector('.accordion-header');
                const body = accordionItem.querySelector('.accordion-body');
                header.addEventListener('click', () => {
                    const isActive = accordionItem.classList.contains('active');
                    document.querySelectorAll('#interview-questions-accordion .accordion-item').forEach(item => {
                        item.classList.remove('active');
                        item.querySelector('.accordion-body').style.maxHeight = null;
                    });
                    if (!isActive) {
                        accordionItem.classList.add('active');
                        body.style.maxHeight = body.scrollHeight + 'px';
                    }
                });
                interviewQuestionsAccordion.appendChild(accordionItem);
            });
        } else {
            interviewQuestionsAccordion.innerHTML = '<p style="color: var(--text-muted); font-size: 0.95rem;">No interview preparation questions generated.</p>';
        }

        // Learning Roadmap timeline
        roadmapTimeline.innerHTML = '';
        if (data.roadmap && data.roadmap.length > 0) {
            data.roadmap.forEach(step => {
                const timelineItem = document.createElement('div');
                timelineItem.className = 'timeline-item';
                
                let resourcesHtml = '';
                if (step.resources && step.resources.length > 0) {
                    resourcesHtml = `
                        <div class="timeline-resources">
                            <span class="timeline-resources-label">Resources:</span>
                            ${step.resources.map(res => `<span class="resource-badge">${escapeHTML(res)}</span>`).join('')}
                        </div>
                    `;
                }

                timelineItem.innerHTML = `
                    <div class="timeline-badge"></div>
                    <div class="timeline-content">
                        <div class="timeline-title">Step ${step.step}: ${escapeHTML(step.title)}</div>
                        <div class="timeline-desc">${escapeHTML(step.description)}</div>
                        ${resourcesHtml}
                    </div>
                `;
                roadmapTimeline.appendChild(timelineItem);
            });
        } else {
            roadmapTimeline.innerHTML = '<p style="color: var(--text-muted); font-size: 0.95rem;">No roadmap timeline generated.</p>';
        }

        coverLetterBody.textContent = data.cover_letter || '';

        if (saveHistory) {
            saveToHistory(role, data);
        }

        setTimeout(() => {
            resultsDashboard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
    }

    // --- Circular Gauge Animation ---
    function animateCircularGauge(circleEl, numberEl, targetScore) {
        const radius = 70;
        const circumference = 2 * Math.PI * radius;
        circleEl.style.strokeDasharray = circumference;
        circleEl.style.strokeDashoffset = circumference;

        let currentScore = 0;
        const duration = 1000;
        const frameRate = 1000 / 60;
        const totalFrames = duration / frameRate;
        const step = targetScore / totalFrames;

        const timer = setInterval(() => {
            currentScore += step;
            if (currentScore >= targetScore) {
                currentScore = targetScore;
                clearInterval(timer);
            }
            numberEl.textContent = `${Math.round(currentScore)}%`;
            circleEl.style.strokeDashoffset = circumference - (currentScore / 100) * circumference;
        }, frameRate);
    }

    // --- Chart.js Radar Drawer ---
    function drawRadarChart(metrics) {
        const ctx = document.getElementById('skillRadarChart').getContext('2d');
        if (radarChartInstance) {
            radarChartInstance.destroy();
        }

        const isLight = document.body.classList.contains('light-mode');
        const gridColor = isLight ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)';
        const angleColor = isLight ? 'rgba(0, 0, 0, 0.15)' : 'rgba(255, 255, 255, 0.15)';
        const labelColor = isLight ? '#1f2937' : '#9ca3af';

        radarChartInstance = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Technical Skills', 'Projects', 'Experience', 'ATS Readiness', 'Communication'],
                datasets: [{
                    label: 'Evaluation Profile',
                    data: [
                        metrics.technical_skills || 70,
                        metrics.projects || 70,
                        metrics.experience || 70,
                        metrics.ats_readiness || 70,
                        metrics.communication || 70
                    ],
                    backgroundColor: 'rgba(168, 85, 247, 0.2)',
                    borderColor: 'rgba(168, 85, 247, 0.85)',
                    borderWidth: 2,
                    pointBackgroundColor: 'rgba(236, 72, 153, 1)',
                    pointBorderColor: '#ffffff',
                    pointHoverBackgroundColor: '#ffffff',
                    pointHoverBorderColor: 'rgba(168, 85, 247, 1)',
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    r: {
                        grid: { color: gridColor },
                        angleLines: { color: angleColor },
                        pointLabels: {
                            color: labelColor,
                            font: { family: 'Outfit', size: 11, weight: '600' }
                        },
                        ticks: {
                            display: false,
                            stepSize: 20
                        },
                        min: 0,
                        max: 100
                    }
                }
            }
        });
    }

    // --- Render Comparison Dashboard ---
    function renderComparison(data, role) {
        resultsDashboard.classList.remove('visible');
        comparisonDashboard.classList.add('visible');

        const v1 = data.v1_scores || {};
        const v2 = data.v2_scores || {};
        const diffs = data.score_changes || { ats_diff: 0, match_diff: 0 };

        betterVersionTitle.textContent = `Recommendation: ${data.better_version}`;
        comparisonSummaryText.textContent = data.comparison_summary || '';
        compDetailedFeedbackBody.textContent = data.detailed_feedback || '';

        // Update score indicators with badge counts
        compV1Match.textContent = `Match: ${v1.match_score}%`;
        compV2Match.textContent = `Match: ${v2.match_score}%`;
        
        // Append dynamic delta badge indicators
        compV2Match.innerHTML += getDeltaBadge(diffs.match_diff);

        // Circular indicators for comparison
        animateCircularGaugeSmall(compV1AtsCircle, compV1AtsNumber, v1.ats_score);
        animateCircularGaugeSmall(compV2AtsCircle, compV2AtsNumber, v2.ats_score);
        compV2AtsNumber.innerHTML += `<br/>` + getDeltaBadge(diffs.ats_diff);

        // V1 Metrics Bars
        const v1m = v1.ats_metrics || { keywords: 70, formatting: 70, action_verbs: 70, completeness: 70 };
        compV1Keywords.textContent = `${v1m.keywords}%`;
        compV1Formatting.textContent = `${v1m.formatting}%`;
        compV1Verbs.textContent = `${v1m.action_verbs}%`;
        compV1Completeness.textContent = `${v1m.completeness}%`;

        setTimeout(() => {
            compV1KeywordsBar.style.width = `${v1m.keywords}%`;
            compV1FormattingBar.style.width = `${v1m.formatting}%`;
            compV1VerbsBar.style.width = `${v1m.action_verbs}%`;
            compV1CompletenessBar.style.width = `${v1m.completeness}%`;
        }, 100);

        // V2 Metrics Bars
        const v2m = v2.ats_metrics || { keywords: 70, formatting: 70, action_verbs: 70, completeness: 70 };
        compV2Keywords.textContent = `${v2m.keywords}%`;
        compV2Formatting.textContent = `${v2m.formatting}%`;
        compV2Verbs.textContent = `${v2m.action_verbs}%`;
        compV2Completeness.textContent = `${v2m.completeness}%`;

        setTimeout(() => {
            compV2KeywordsBar.style.width = `${v2m.keywords}%`;
            compV2FormattingBar.style.width = `${v2m.formatting}%`;
            compV2VerbsBar.style.width = `${v2m.action_verbs}%`;
            compV2CompletenessBar.style.width = `${v2m.completeness}%`;
        }, 120);

        // Text comparison cards
        populateList(compKeywordImprovementsList, data.keyword_improvements);

        // Render V1 vs V2 skills comparisons
        compResolvedSkillsTags.innerHTML = '';
        if (data.missing_skills_resolved && data.missing_skills_resolved.length > 0) {
            data.missing_skills_resolved.forEach(skill => {
                const tag = document.createElement('span');
                tag.className = 'skill-tag';
                tag.style.background = 'rgba(16, 185, 129, 0.08)';
                tag.style.borderColor = 'rgba(16, 185, 129, 0.2)';
                tag.style.color = '#34d399';
                tag.textContent = skill;
                compResolvedSkillsTags.appendChild(tag);
            });
        } else {
            compResolvedSkillsTags.innerHTML = '<span style="color: var(--text-muted); font-size: 0.88rem;">None detected.</span>';
        }

        compRemainingSkillsTags.innerHTML = '';
        if (data.missing_skills_remaining && data.missing_skills_remaining.length > 0) {
            data.missing_skills_remaining.forEach(skill => {
                const tag = document.createElement('span');
                tag.className = 'skill-tag';
                tag.style.background = 'rgba(245, 158, 11, 0.08)';
                tag.style.borderColor = 'rgba(245, 158, 11, 0.2)';
                tag.style.color = '#fbbf24';
                tag.textContent = skill;
                compRemainingSkillsTags.appendChild(tag);
            });
        } else {
            compRemainingSkillsTags.innerHTML = '<span style="color: var(--text-muted); font-size: 0.88rem;">No remaining skills identified!</span>';
        }

        setTimeout(() => {
            comparisonDashboard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
    }

    function animateCircularGaugeSmall(circleEl, numberEl, targetScore) {
        const radius = 54;
        const circumference = 2 * Math.PI * radius;
        circleEl.style.strokeDasharray = circumference;
        circleEl.style.strokeDashoffset = circumference;

        let currentScore = 0;
        const duration = 1000;
        const frameRate = 1000 / 60;
        const totalFrames = duration / frameRate;
        const step = targetScore / totalFrames;

        const timer = setInterval(() => {
            currentScore += step;
            if (currentScore >= targetScore) {
                currentScore = targetScore;
                clearInterval(timer);
            }
            numberEl.innerHTML = `${Math.round(currentScore)}%<br/><span style="font-size: 0.65rem; color: var(--text-secondary); text-transform: uppercase;">ATS</span>`;
            circleEl.style.strokeDashoffset = circumference - (currentScore / 100) * circumference;
        }, frameRate);
    }

    function getDeltaBadge(diff) {
        if (diff > 0) {
            return `<span class="delta-badge positive">+${diff}%</span>`;
        } else if (diff < 0) {
            return `<span class="delta-badge negative">${diff}%</span>`;
        }
        return `<span class="delta-badge neutral">0%</span>`;
    }

    function populateList(ulElement, items) {
        ulElement.innerHTML = '';
        if (items && items.length > 0) {
            items.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                ulElement.appendChild(li);
            });
        } else {
            const li = document.createElement('li');
            li.textContent = 'None identified.';
            ulElement.appendChild(li);
        }
    }

    // --- Clipboard and Downloads ---
    copySummaryBtn.addEventListener('click', () => {
        const text = summaryTextBody.textContent;
        if (!text || text.startsWith("Summarizing")) return;
        navigator.clipboard.writeText(text).then(() => {
            showToast('Professional summary copied to clipboard!');
        }).catch(err => {
            console.error(err);
            showToast('Failed to copy summary.', 'error');
        });
    });

    copyBtn.addEventListener('click', () => {
        const text = coverLetterBody.textContent;
        if (!text) return;
        navigator.clipboard.writeText(text).then(() => {
            showToast('Cover letter copied to clipboard!');
            
            const originalHTML = copyBtn.innerHTML;
            copyBtn.innerHTML = `
                <svg viewBox="0 0 20 20" fill="currentColor" style="width: 16px; height: 16px;">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg> Copied!`;
            copyBtn.style.borderColor = 'var(--success)';
            copyBtn.style.color = 'var(--success)';
            
            setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
                copyBtn.style.borderColor = '';
                copyBtn.style.color = '';
            }, 2000);
        }).catch(err => {
            console.error(err);
            showToast('Failed to copy letter.', 'error');
        });
    });

    // Single Cover Letter PDF export
    downloadPdfBtn.addEventListener('click', () => {
        const text = coverLetterBody.textContent;
        if (!text) return;
        const role = targetRoleInput.value.trim().replace(/[^a-z0-9]/gi, '_');
        downloadTxtAsPdf(`${role}_Cover_Letter.pdf`, text);
    });

    // Single Cover Letter DOCX export
    downloadDocxBtn.addEventListener('click', () => {
        const text = coverLetterBody.textContent;
        if (!text) return;
        const role = targetRoleInput.value.trim().replace(/[^a-z0-9]/gi, '_');
        downloadTxtAsDocx(`${role}_Cover_Letter.doc`, text, "Cover Letter");
    });

    // Complete Analysis Report PDF export
    downloadFullPdfBtn.addEventListener('click', () => {
        if (!lastSingleAnalysisData) return;
        const role = targetRoleInput.value.trim();
        const roleSlug = role.replace(/[^a-z0-9]/gi, '_');
        
        try {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            const primaryColor = [99, 102, 241]; // Indigo
            const textColor = [51, 51, 51]; // Dark gray
            const headerColor = [31, 41, 55]; // Dark slate

            let y = 20;
            const pageHeight = doc.internal.pageSize.height;

            const checkPageFlow = (neededHeight) => {
                if (y + neededHeight > pageHeight - 20) {
                    doc.addPage();
                    y = 20;
                    return true;
                }
                return false;
            };

            // Title
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(22);
            doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
            doc.text("CV_ELEVATE - Resume Analysis Report", 20, y);
            y += 8;

            doc.setFontSize(12);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(107, 114, 128); // Muted grey
            doc.text(`Target Job Role: ${role} | Score: ${lastSingleAnalysisData.match_score}% Match / ${lastSingleAnalysisData.ats_score}% ATS`, 20, y);
            y += 12;

            // Summary
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(14);
            doc.setTextColor(headerColor[0], headerColor[1], headerColor[2]);
            doc.text("Professional Summary Suggestions", 20, y);
            y += 6;
            
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(10.5);
            doc.setTextColor(textColor[0], textColor[1], textColor[2]);
            const splitSummary = doc.splitTextToSize(lastSingleAnalysisData.summary || "No summary suggestions generated.", 170);
            doc.text(splitSummary, 20, y);
            y += (splitSummary.length * 5.5) + 8;

            // Strengths, Weaknesses, Suggestions
            checkPageFlow(40);
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(14);
            doc.setTextColor(headerColor[0], headerColor[1], headerColor[2]);
            doc.text("Strengths, Weaknesses, & Suggestions", 20, y);
            y += 6;

            doc.setFontSize(10);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(16, 185, 129); // Green
            doc.text("Key Strengths:", 20, y);
            y += 5;
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(textColor[0], textColor[1], textColor[2]);
            lastSingleAnalysisData.strengths.forEach(str => {
                checkPageFlow(6);
                doc.text(`- ${str}`, 22, y);
                y += 5.5;
            });
            y += 3;

            checkPageFlow(20);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(239, 68, 68); // Red
            doc.text("Areas of Improvement (Weaknesses):", 20, y);
            y += 5;
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(textColor[0], textColor[1], textColor[2]);
            lastSingleAnalysisData.weaknesses.forEach(wk => {
                checkPageFlow(6);
                doc.text(`- ${wk}`, 22, y);
                y += 5.5;
            });
            y += 3;

            checkPageFlow(20);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(245, 158, 11); // Warning orange
            doc.text("Actionable Optimization Suggestions:", 20, y);
            y += 5;
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(textColor[0], textColor[1], textColor[2]);
            lastSingleAnalysisData.suggestions.forEach(sug => {
                checkPageFlow(6);
                doc.text(`- ${sug}`, 22, y);
                y += 5.5;
            });
            y += 8;

            // Bullet Rewrite suggestions
            checkPageFlow(30);
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(14);
            doc.setTextColor(headerColor[0], headerColor[1], headerColor[2]);
            doc.text("Bullet-Point Rewrite Suggestions", 20, y);
            y += 6;

            doc.setFontSize(10);
            lastSingleAnalysisData.rewrite_suggestions.forEach((rw, idx) => {
                checkPageFlow(30);
                doc.setFont('helvetica', 'bold');
                doc.setTextColor(headerColor[0], headerColor[1], headerColor[2]);
                doc.text(`Suggestion ${idx + 1}:`, 20, y);
                y += 5;

                doc.setFont('helvetica', 'italic');
                doc.setTextColor(239, 68, 68);
                const splitOrig = doc.splitTextToSize(`Current: "${rw.current}"`, 170);
                doc.text(splitOrig, 22, y);
                y += (splitOrig.length * 5) + 1;

                doc.setFont('helvetica', 'normal');
                doc.setTextColor(16, 185, 129);
                const splitImp = doc.splitTextToSize(`Improved: "${rw.improved}"`, 170);
                doc.text(splitImp, 22, y);
                y += (splitImp.length * 5) + 1;

                doc.setTextColor(textColor[0], textColor[1], textColor[2]);
                const splitReas = doc.splitTextToSize(`Reason: ${rw.reason}`, 170);
                doc.text(splitReas, 22, y);
                y += (splitReas.length * 5) + 6;
            });

            // Interview Prep
            checkPageFlow(30);
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(14);
            doc.setTextColor(headerColor[0], headerColor[1], headerColor[2]);
            doc.text("Tailored Interview Preparation", 20, y);
            y += 6;

            doc.setFontSize(10);
            lastSingleAnalysisData.interview_questions.forEach((iq, idx) => {
                checkPageFlow(35);
                doc.setFont('helvetica', 'bold');
                doc.setTextColor(headerColor[0], headerColor[1], headerColor[2]);
                const splitQ = doc.splitTextToSize(`Q${idx + 1}: ${iq.question}`, 170);
                doc.text(splitQ, 20, y);
                y += (splitQ.length * 5.5) + 1;

                doc.setFont('helvetica', 'normal');
                doc.setTextColor(textColor[0], textColor[1], textColor[2]);
                const splitAns = doc.splitTextToSize(`Suggested Answer: ${iq.suggested_answer}`, 170);
                doc.text(splitAns, 22, y);
                y += (splitAns.length * 5) + 1;

                doc.setFont('helvetica', 'italic');
                doc.setTextColor(107, 114, 128);
                const splitHint = doc.splitTextToSize(`Strategy: ${iq.answer_hint}`, 170);
                doc.text(splitHint, 22, y);
                y += (splitHint.length * 5) + 5;
            });

            // Roadmap
            checkPageFlow(30);
            y += 4;
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(14);
            doc.setTextColor(headerColor[0], headerColor[1], headerColor[2]);
            doc.text("Interactive Career Learning Roadmap", 20, y);
            y += 6;

            doc.setFontSize(10);
            lastSingleAnalysisData.roadmap.forEach((step) => {
                checkPageFlow(25);
                doc.setFont('helvetica', 'bold');
                doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
                doc.text(`Step ${step.step}: ${step.title}`, 20, y);
                y += 5;

                doc.setFont('helvetica', 'normal');
                doc.setTextColor(textColor[0], textColor[1], textColor[2]);
                const splitDesc = doc.splitTextToSize(step.description, 170);
                doc.text(splitDesc, 22, y);
                y += (splitDesc.length * 5) + 1;

                doc.setFont('helvetica', 'bold');
                doc.setTextColor(107, 114, 128);
                doc.text(`Resources: ${step.resources.join(', ')}`, 22, y);
                y += 7;
            });

            // Cover Letter
            checkPageFlow(40);
            y += 4;
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(14);
            doc.setTextColor(headerColor[0], headerColor[1], headerColor[2]);
            doc.text("Tailored Cover Letter", 20, y);
            y += 6;

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(10.5);
            doc.setTextColor(textColor[0], textColor[1], textColor[2]);
            const splitLetter = doc.splitTextToSize(lastSingleAnalysisData.cover_letter || "No cover letter generated.", 170);
            splitLetter.forEach(line => {
                if (y > pageHeight - 20) {
                    doc.addPage();
                    y = 20;
                }
                doc.text(line, 20, y);
                y += 5.5;
            });

            doc.save(`${roleSlug}_Full_Analysis_Report.pdf`);
            showToast('Complete PDF Analysis Report downloaded!');
        } catch (err) {
            console.error(err);
            showToast('Failed to generate PDF Report.', 'error');
        }
    });

    // Complete Analysis Report DOCX export
    downloadFullDocxBtn.addEventListener('click', () => {
        if (!lastSingleAnalysisData) return;
        const role = targetRoleInput.value.trim();
        const roleSlug = role.replace(/[^a-z0-9]/gi, '_');

        let htmlReportContent = '';

        // Add Summary
        htmlReportContent += `<h2>Professional Summary</h2><p>${escapeHTML(lastSingleAnalysisData.summary)}</p>`;
        
        // Add Strengths/Weaknesses
        htmlReportContent += `<h2>Strengths</h2><ul>${lastSingleAnalysisData.strengths.map(s => `<li>${escapeHTML(s)}</li>`).join('')}</ul>`;
        htmlReportContent += `<h2>Areas of Improvement (Weaknesses)</h2><ul>${lastSingleAnalysisData.weaknesses.map(w => `<li>${escapeHTML(w)}</li>`).join('')}</ul>`;
        htmlReportContent += `<h2>Actionable Suggestions</h2><ul>${lastSingleAnalysisData.suggestions.map(s => `<li>${escapeHTML(s)}</li>`).join('')}</ul>`;

        // Add Rewrites
        htmlReportContent += `<h2>Resume Bullet-Point Rewrite Suggestions</h2>`;
        lastSingleAnalysisData.rewrite_suggestions.forEach((rw, idx) => {
            htmlReportContent += `
                <p><strong>Suggestion ${idx + 1}:</strong><br/>
                <span style="color: #ef4444;">Current:</span> "${escapeHTML(rw.current)}"<br/>
                <span style="color: #10b981;">AI-Optimized:</span> "${escapeHTML(rw.improved)}"<br/>
                <strong>Reason:</strong> ${escapeHTML(rw.reason)}</p>
            `;
        });

        // Add Interview Prep
        htmlReportContent += `<h2>Interview Questions & Answers</h2>`;
        lastSingleAnalysisData.interview_questions.forEach((iq, idx) => {
            htmlReportContent += `
                <p><strong>Q${idx + 1}: ${escapeHTML(iq.question)}</strong><br/>
                <strong>Suggested Answer:</strong> ${escapeHTML(iq.suggested_answer)}<br/>
                <strong>Strategy:</strong> <em>${escapeHTML(iq.answer_hint)}</em></p>
            `;
        });

        // Add Roadmap
        htmlReportContent += `<h2>Career Learning Roadmap</h2>`;
        lastSingleAnalysisData.roadmap.forEach((step) => {
            htmlReportContent += `
                <p><strong>Step ${step.step}: ${escapeHTML(step.title)}</strong><br/>
                ${escapeHTML(step.description)}<br/>
                <strong>Recommended Resources:</strong> ${escapeHTML(step.resources.join(', '))}</p>
            `;
        });

        // Add Cover Letter
        htmlReportContent += `<h2>Tailored Cover Letter</h2>`;
        htmlReportContent += lastSingleAnalysisData.cover_letter.split('\n').map(p => {
            if (p.trim() === '') return '<br/>';
            return `<p>${escapeHTML(p)}</p>`;
        }).join('');

        downloadTxtAsDocx(`${roleSlug}_Full_Analysis_Report.doc`, htmlReportContent, "Complete ATS Resume Analysis Report");
    });

    function downloadTxtAsPdf(filename, text) {
        try {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(11);
            doc.setTextColor(51, 51, 51);

            const splitText = doc.splitTextToSize(text, 170);
            
            let y = 25;
            const pageHeight = doc.internal.pageSize.height;

            splitText.forEach(line => {
                if (y > pageHeight - 25) {
                    doc.addPage();
                    y = 25;
                }
                doc.text(line, 20, y);
                y += 6.5;
            });

            doc.save(filename);
            showToast('PDF downloaded successfully!');
        } catch (err) {
            console.error(err);
            showToast('Failed to generate PDF.', 'error');
        }
    }

    function downloadTxtAsDocx(filename, innerHtmlContent, title) {
        try {
            const htmlContent = `
            <html xmlns:o="urn:schemas-microsoft-com:office:office" 
                  xmlns:w="urn:schemas-microsoft-com:office:word" 
                  xmlns="http://www.w3.org/TR/REC-html40">
            <head>
                <title>${title}</title>
                <!--[if gte mso 9]>
                <xml>
                    <w:WordDocument>
                        <w:View>Print</w:View>
                        <w:Zoom>100</w:Zoom>
                        <w:DoNotOptimizeForBrowser/>
                    </w:WordDocument>
                </xml>
                <![endif]-->
                <style>
                    body {
                        font-family: 'Arial', sans-serif;
                        line-height: 1.6;
                        color: #333333;
                        padding: 40px;
                    }
                    h1 { color: #6366f1; border-bottom: 2px solid #a855f7; padding-bottom: 10px; font-family: 'Georgia', serif; }
                    h2 { color: #a855f7; margin-top: 25px; border-bottom: 1px solid #e5e7eb; padding-bottom: 5px; }
                    p { margin-bottom: 14px; text-align: justify; }
                    li { margin-bottom: 8px; }
                </style>
            </head>
            <body>
                <h1>${title}</h1>
                ${innerHtmlContent}
            </body>
            </html>
            `;

            const blob = new Blob(['\ufeff' + htmlContent], { type: 'application/msword;charset=utf-8' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            showToast('DOCX document downloaded successfully!');
        } catch (err) {
            console.error(err);
            showToast('Failed to download DOCX.', 'error');
        }
    }

    // Helper helper to escape HTML
    function escapeHTML(str) {
        if (!str) return '';
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // --- Reset App State ---
    resetBtn.addEventListener('click', () => resetApp(true));
    resetCompBtn.addEventListener('click', () => resetApp(false));

    function resetApp(isSingle = true) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => {
            if (isSingle) {
                resultsDashboard.classList.remove('visible');
                resetFileSelection('single');
            } else {
                comparisonDashboard.classList.remove('visible');
                resetFileSelection('v1');
                resetFileSelection('v2');
            }
            
            targetRoleInput.value = '';
            jobDescriptionInput.value = '';

            // Reset dials
            animateCircularGauge(scoreCircle, scoreNumber, 0);
            animateCircularGauge(atsScoreCircle, atsScoreNumber, 0);
            
            if (radarChartInstance) {
                radarChartInstance.destroy();
                radarChartInstance = null;
            }
        }, 400);
    }

    // --- Analysis History Subsystem (localStorage) ---
    function saveToHistory(role, data) {
        try {
            let history = JSON.parse(localStorage.getItem('cv_elevate_history') || '[]');
            if (jobDescriptionInput.value.trim() && !data.job_description) {
                data.job_description = jobDescriptionInput.value.trim();
            }

            const newEntry = {
                id: Date.now().toString(),
                role: role,
                date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }),
                match_score: data.match_score,
                ats_score: data.ats_score,
                data: data
            };

            history = [newEntry, ...history].slice(0, 10);
            localStorage.setItem('cv_elevate_history', JSON.stringify(history));
            loadHistoryUI();
        } catch (e) {
            console.error('Failed to save history', e);
        }
    }

    function initializeMockHistory() {
        try {
            let history = JSON.parse(localStorage.getItem('cv_elevate_history') || '[]');
            if (history.length === 0) {
                const mockData = {
                    "match_score": 85,
                    "match_breakdown": {
                        "keyword_match": 85,
                        "skills_match": 90,
                        "experience_match": 80,
                        "education_match": 90
                    },
                    "ats_score": 80,
                    "ats_metrics": {
                        "keywords": 80,
                        "formatting": 85,
                        "action_verbs": 80,
                        "completeness": 85
                    },
                    "section_scores": {
                        "education": 9,
                        "skills": 9,
                        "projects": 8,
                        "experience": 8,
                        "achievements": 7
                    },
                    "radar_metrics": {
                        "technical_skills": 90,
                        "projects": 85,
                        "experience": 80,
                        "ats_readiness": 85,
                        "communication": 90
                    },
                    "summary": "Accomplished Frontend Engineer with over 5 years of experience specializing in building responsive, high-performance web applications using React, TypeScript, and modern state management. Proven track record of collaborating with cross-functional teams to deliver scalable UI components and optimize browser rendering paths. Passionate about engineering clean code, mentoring junior developers, and implementing robust frontend architectures.",
                    "strengths": [
                        "Robust technical stack matching the job requirement (React, TypeScript, Next.js).",
                        "Strong portfolio of projects showing experience with complex state management.",
                        "Clear presentation of professional experience using active action verbs."
                    ],
                    "weaknesses": [
                        "Resume lacks specific performance metrics (e.g. page load optimization percentage) in the experience section.",
                        "DevOps skills such as CI/CD pipelines and containerization (Docker) are not prominently featured."
                    ],
                    "suggestions": [
                        "Incorporate measurable business impact or performance metrics where possible (e.g. 'Reduced page load times by [X]%').",
                        "Add a section highlighting basic DevOps tools or cloud service experience (e.g. AWS, Docker, GitHub Actions)."
                    ],
                    "missing_skills": {
                        "Frontend": ["Next.js", "Redux Toolkit"],
                        "Backend": ["Node.js", "Express"],
                        "DevOps": ["Docker", "GitHub Actions"],
                        "Other": ["CI/CD"]
                    },
                    "rewrite_suggestions": [
                        {
                            "current": "Responsible for writing frontend code for the company website.",
                            "improved": "Engineered scalable frontend architecture for the core company web application using React and TypeScript, improving rendering efficiency and layout responsiveness.",
                            "reason": "Replaces passive phrasing with strong action verbs ('Engineered') and highlights specific technologies and technical outcomes."
                        },
                        {
                            "current": "Made page load times faster.",
                            "improved": "Optimized browser rendering pathways, bundled assets, and lazy-loaded components to improve page load speed by [X]%.",
                            "reason": "Specifies the technical strategies used (lazy loading, bundling) and includes a template metric placeholder [X]% for the candidate to fill in."
                        }
                    ],
                    "cover_letter": "Dear Hiring Team,\n\nI am writing to express my strong interest in the Senior Frontend Engineer position. With a solid foundation in software engineering and over five years of dedicated experience building rich, interactive user interfaces, I am excited about the opportunity to contribute to your team.\n\nThroughout my career, I have focused on delivering high-quality web experiences. For instance, in my previous role, I engineered scalable frontend architectures using React and TypeScript. By optimizing browser rendering pathways, lazy-loading components, and streamlining asset bundles, I significantly improved frontend efficiency and layout responsiveness. I also led the implementation of modern state management patterns, collaborating closely with backend engineers to define clear API contracts.\n\nYour target job description emphasizes the need for a developer who can build scalable systems and mentor other team members. In my previous work, I regularly mentored junior developers, conducted constructive code reviews, and advocated for frontend testing best practices. I am confident that my technical skills in React, TypeScript, and state management, combined with my collaborative approach, make me a great fit for your engineering team.\n\nThank you for your time and consideration. I look forward to the possibility of discussing how my experience aligns with your team's needs.\n\nSincerely,\nJane Doe",
                    "interview_questions": [
                        {
                            "question": "How do you optimize render performance in a large-scale React application?",
                            "suggested_answer": "To optimize React rendering, I use tools like React.memo, useMemo, and useCallback to prevent unnecessary re-renders of child components. Additionally, I perform code-splitting using React.lazy and Suspense to lazy-load routes and non-critical components. I also analyze performance bottlenecks using the React DevTools Profiler to identify long-running renders and virtualize long lists with libraries like react-window or react-virtualized.",
                            "answer_hint": "Focus on specific techniques you have used, such as hooks, code-splitting, virtualization, and profiling tools."
                        },
                        {
                            "question": "Can you describe a time when you had to resolve a complex state management issue?",
                            "suggested_answer": "In a previous project, we had a complex dashboard with multiple charts and tables sharing the same real-time data source. The application became sluggish due to prop drilling and redundant API calls. I resolved this by introducing Redux Toolkit with RTK Query. This centralized the state, enabled automatic caching and synchronization of API data, and avoided unnecessary re-renders across the independent dashboard widgets.",
                            "answer_hint": "Structure your response using the STAR method (Situation, Task, Action, Result) and explain the technical reasoning behind your architectural choices."
                        },
                        {
                            "question": "What is your approach to ensuring type-safety in a TypeScript project?",
                            "suggested_answer": "I enforce strict compiler flags in tsconfig.json, such as noImplicitAny and strictNullChecks. I avoid using the 'any' type, opting for 'unknown' or specific interfaces/types. I write robust type guards for runtime validation and leverage TypeScript's utility types like Pick, Omit, and Partial to keep types DRY. I also ensure team consistency by configuring ESLint rules for TypeScript.",
                            "answer_hint": "Mention compiler configuration, avoiding 'any', and using utility types or type guards to show deep TypeScript proficiency."
                        }
                    ],
                    "roadmap": [
                        {
                            "step": 1,
                            "title": "Master Next.js & Server-Side Rendering",
                            "description": "Learn server-side rendering (SSR), static site generation (SSG), and incremental static regeneration (ISR) to build SEO-friendly React apps.",
                            "resources": ["Next.js Official Documentation", "Vercel Next.js Learn Course"]
                        },
                        {
                            "step": 2,
                            "title": "Deepen DevOps & CI/CD Fundamentals",
                            "description": "Understand containerization with Docker and automate linting, testing, and deployment processes using GitHub Actions.",
                            "resources": ["Docker for Beginners Guide", "GitHub Actions Learning Pathways"]
                        }
                    ],
                    "processing_time": 2.45,
                    "job_description": "We are seeking a Senior Frontend Engineer with expertise in React, TypeScript, and state management to help build our scalable next-generation application. Experience in performance optimization and mentoring junior developers is required."
                };

                const initialEntry = {
                    id: "mock_history_sample",
                    role: "Senior Frontend Engineer",
                    date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }),
                    match_score: mockData.match_score,
                    ats_score: mockData.ats_score,
                    data: mockData
                };

                history = [initialEntry];
                localStorage.setItem('cv_elevate_history', JSON.stringify(history));
            }
        } catch (e) {
            console.error('Failed to initialize mock history', e);
        }
    }

    function loadHistoryUI() {
        try {
            let history = JSON.parse(localStorage.getItem('cv_elevate_history') || '[]');
            if (history.length === 0) {
                recentAnalysesSection.style.display = 'none';
                return;
            }
            
            recentAnalysesSection.style.display = 'block';
            historyList.innerHTML = '';

            history.forEach(entry => {
                const card = document.createElement('div');
                card.className = 'history-card';
                card.innerHTML = `
                    <div class="history-info-wrapper">
                        <div class="history-role" title="${escapeHTML(entry.role)}">${escapeHTML(entry.role)}</div>
                        <div class="history-date">${entry.date}</div>
                        <div class="history-scores">
                            <span class="history-score-badge match">Match: ${entry.match_score}%</span>
                            <span class="history-score-badge ats">ATS: ${entry.ats_score}%</span>
                        </div>
                    </div>
                    <div class="history-actions">
                        <button type="button" class="btn-history-load" data-id="${entry.id}">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width:14px; height:14px;">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                <circle cx="12" cy="12" r="3"></circle>
                            </svg>
                            View Report
                        </button>
                        <button type="button" class="btn-history-delete" data-id="${entry.id}" aria-label="Delete analysis history entry">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width:14px; height:14px;">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    </div>
                `;

                // Load cached report action
                card.querySelector('.btn-history-load').addEventListener('click', () => {
                    switchTab('single');
                    targetRoleInput.value = entry.role;
                    jobDescriptionInput.value = entry.data.job_description || '';

                    // Mock upload details
                    fileNameEl.textContent = 'History_Saved_Resume.pdf';
                    fileSizeEl.textContent = 'Saved Cache';
                    filePreview.style.display = 'flex';
                    toggleZonePlaceholder(uploadZone, false);

                    lastSingleAnalysisData = entry.data;
                    renderResults(entry.data, entry.role, false);
                    showToast('Loaded saved analysis report!');
                });

                card.querySelector('.btn-history-delete').addEventListener('click', (e) => {
                    e.stopPropagation();
                    deleteHistoryEntry(entry.id);
                });

                historyList.appendChild(card);
            });
        } catch (e) {
            console.error('Failed to load history', e);
        }
    }

    function deleteHistoryEntry(id) {
        try {
            let history = JSON.parse(localStorage.getItem('cv_elevate_history') || '[]');
            history = history.filter(entry => entry.id !== id);
            localStorage.setItem('cv_elevate_history', JSON.stringify(history));
            loadHistoryUI();
            showToast('History item deleted.', 'success');
        } catch (e) {
            console.error(e);
        }
    }

    // --- Toast Notifications ---
    function showToast(message, type = 'success') {
        toast.textContent = message;
        toast.style.background = type === 'error' ? '#ef4444' : '#10b981';
        toast.style.display = 'block';
        setTimeout(() => {
            toast.style.display = 'none';
        }, 3000);
    }
});
