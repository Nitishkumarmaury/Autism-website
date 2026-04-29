/**
 * Screening Form Component - ASD Assessment questionnaire
 */

const ScreeningForm = () => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
    const [answers, setAnswers] = React.useState({});
    const [caregiverInfo, setCaregiverInfo] = React.useState({
        relationship: '',
        childAge: '',
        childName: ''
    });
    const [formStage, setFormStage] = React.useState('caregiver'); // caregiver, questions, results
    const [screeningResult, setScreeningResult] = React.useState(null);
    const [infoValidation, setInfoValidation] = React.useState({});

    const questions = ScreeningLogic.SCREENING_QUESTIONS;
    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    const allQuestionsAnswered = Object.keys(answers).length === questions.length;

    /**
     * Handle caregiver information submission
     */
    const handleCaregiverSubmit = (e) => {
        e.preventDefault();

        const validation = {};
        if (!caregiverInfo.relationship) validation.relationship = true;
        if (!caregiverInfo.childAge) validation.childAge = true;

        setInfoValidation(validation);

        if (Object.keys(validation).length === 0) {
            setFormStage('questions');
            VoiceManager.giveInstruction(ScreeningLogic.SCREENING_QUESTIONS[0].question).catch(() => {});
        }
    };

    /**
     * Handle question answer
     */
    const handleAnswer = (answer) => {
        setAnswers(prev => ({
            ...prev,
            [currentQuestion.id]: answer
        }));

        // Auto-advance after a short delay
        setTimeout(() => {
            if (currentQuestionIndex < questions.length - 1) {
                handleNextQuestion();
            } else {
                handleSubmitForm();
            }
        }, 500);
    };

    /**
     * Navigate to next question
     */
    const handleNextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            const nextIndex = currentQuestionIndex + 1;
            setCurrentQuestionIndex(nextIndex);
            VoiceManager.giveInstruction(questions[nextIndex].question).catch(() => {});
        }
    };

    /**
     * Navigate to previous question
     */
    const handlePrevQuestion = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
        }
    };

    /**
     * Submit form and generate results
     */
    const handleSubmitForm = () => {
        if (!allQuestionsAnswered) {
            alert('Please answer all questions before submitting.');
            return;
        }

        const report = ScreeningLogic.generateReport(answers, caregiverInfo);
        StorageManager.saveScreeningResult(report);
        setScreeningResult(report);
        setFormStage('results');

        VoiceManager.readResultsSummary(report.riskAssessment.level, report.scores.percentage).catch(() => {});
    };

    /**
     * Reset form
     */
    const handleReset = () => {
        setFormStage('caregiver');
        setCurrentQuestionIndex(0);
        setAnswers({});
        setCaregiverInfo({ relationship: '', childAge: '', childName: '' });
        setScreeningResult(null);
        setInfoValidation({});
    };

    // ============ CAREGIVER INFO STAGE ============
    if (formStage === 'caregiver') {
        return (
            <div>
                <div className="section-title">
                    📋 Autism Spectrum Assessment Form
                </div>

                <div className="alert alert-info">
                    <div className="alert-icon">ℹ️</div>
                    <div className="alert-content">
                        <div className="alert-title">Assessment Overview</div>
                        <div className="alert-message">
                            This screening tool evaluates developmental behaviors across multiple domains. 
                            It takes approximately 5-10 minutes to complete. Your honest responses will help provide 
                            meaningful insights.
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-title">👤 About the Child</div>
                    <form onSubmit={handleCaregiverSubmit}>
                        <div className="form-group">
                            <label className="required">Child's Name</label>
                            <input
                                type="text"
                                value={caregiverInfo.childName}
                                onChange={(e) => setCaregiverInfo({
                                    ...caregiverInfo,
                                    childName: e.target.value
                                })}
                                placeholder="Optional"
                            />
                        </div>

                        <div className="form-group">
                            <label className="required">Child's Age</label>
                            <input
                                type="number"
                                min="0"
                                max="20"
                                value={caregiverInfo.childAge}
                                onChange={(e) => setCaregiverInfo({
                                    ...caregiverInfo,
                                    childAge: e.target.value
                                })}
                                placeholder="Enter age in years"
                                style={{ borderColor: infoValidation.childAge ? 'var(--danger-color)' : '' }}
                            />
                            {infoValidation.childAge && (
                                <span style={{ color: 'var(--danger-color)', fontSize: '12px' }}>Age is required</span>
                            )}
                        </div>

                        <div className="form-group">
                            <label className="required">Your Relationship to the Child</label>
                            <select
                                value={caregiverInfo.relationship}
                                onChange={(e) => setCaregiverInfo({
                                    ...caregiverInfo,
                                    relationship: e.target.value
                                })}
                                style={{ borderColor: infoValidation.relationship ? 'var(--danger-color)' : '' }}
                            >
                                <option value="">-- Select --</option>
                                <option value="Parent">Parent</option>
                                <option value="Guardian">Guardian</option>
                                <option value="Teacher">Teacher</option>
                                <option value="Healthcare Provider">Healthcare Provider</option>
                                <option value="Other">Other</option>
                            </select>
                            {infoValidation.relationship && (
                                <span style={{ color: 'var(--danger-color)', fontSize: '12px' }}>
                                    Please select your relationship
                                </span>
                            )}
                        </div>

                        <button type="submit" className="btn btn-primary btn-block mt-20">
                            Begin Assessment →
                        </button>
                    </form>
                </div>

                <div className="card">
                    <div className="card-title">📊 Assessment Categories</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                        {Object.entries(ScreeningLogic.SCREENING_CATEGORIES).map(([key, category]) => (
                            <div key={key} style={{
                                padding: '15px',
                                background: 'var(--neutral-light)',
                                borderRadius: 'var(--border-radius)',
                                borderLeft: '4px solid var(--primary-color)'
                            }}>
                                <strong style={{ color: 'var(--primary-color)', display: 'block', marginBottom: '5px' }}>
                                    {category.name}
                                </strong>
                                <small style={{ color: 'var(--text-secondary)' }}>
                                    {category.description}
                                </small>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    // ============ QUESTIONS STAGE ============
    if (formStage === 'questions') {
        const selectedAnswer = answers[currentQuestion.id];

        return (
            <div>
                <div className="section-title">
                    📋 Assessment Questions
                </div>

                <div className="card">
                    <div style={{ marginBottom: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                                Question {currentQuestionIndex + 1} of {questions.length}
                            </span>
                            <span style={{ color: 'var(--primary-color)', fontWeight: 'bold', fontSize: '14px' }}>
                                {Math.round(progress)}%
                            </span>
                        </div>
                        <div className="progress-bar">
                            <div className="progress-fill" style={{ width: progress + '%' }} />
                        </div>
                    </div>

                    <div style={{ marginBottom: '30px' }}>
                        <div style={{
                            fontSize: '18px',
                            fontWeight: '600',
                            marginBottom: '10px',
                            color: 'var(--text-primary)'
                        }}>
                            {currentQuestion.question}
                        </div>
                        <small style={{ color: 'var(--text-secondary)' }}>
                            Category: {ScreeningLogic.SCREENING_CATEGORIES[currentQuestion.category].name}
                        </small>
                    </div>

                    <div className="form-group">
                        <div className="radio-group">
                            {currentQuestion.options.map((option, idx) => (
                                <label key={idx} className="radio-item">
                                    <input
                                        type="radio"
                                        name={`question-${currentQuestion.id}`}
                                        value={option.label}
                                        checked={selectedAnswer === option.label}
                                        onChange={() => handleAnswer(option.label)}
                                    />
                                    <span>{option.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
                        <button
                            className="btn btn-outline"
                            onClick={handlePrevQuestion}
                            disabled={currentQuestionIndex === 0}
                        >
                            ← Previous
                        </button>
                        {currentQuestionIndex === questions.length - 1 ? (
                            <button
                                className="btn btn-success"
                                onClick={handleSubmitForm}
                                disabled={!allQuestionsAnswered}
                                style={{ flex: 1 }}
                            >
                                Submit Assessment →
                            </button>
                        ) : (
                            <button
                                className="btn btn-primary"
                                onClick={handleNextQuestion}
                                disabled={!selectedAnswer}
                                style={{ flex: 1 }}
                            >
                                Next →
                            </button>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    // ============ RESULTS STAGE ============
    if (formStage === 'results' && screeningResult) {
        const report = screeningResult;
        const risk = report.riskAssessment;

        return (
            <div>
                <div className="section-title">
                    📊 Assessment Results
                </div>

                <div className="alert alert-info">
                    <div className="alert-icon">ℹ️</div>
                    <div className="alert-content">
                        <div className="alert-title">Important Disclaimer</div>
                        <div className="alert-message">
                            {report.disclaimer}
                        </div>
                    </div>
                </div>

                {/* Risk Level Card */}
                <div className={`card risk-level-card ${risk.level}`}>
                    <div className="risk-level-title">Risk Assessment Result</div>
                    <div className="risk-level-value">{risk.label}</div>
                    <div className="risk-level-desc">{risk.description}</div>
                </div>

                {/* Overall Score */}
                <div className="card">
                    <div className="card-title">Overall Score</div>
                    <div style={{ textAlign: 'center', padding: '20px' }}>
                        <div style={{ fontSize: '48px', fontWeight: 'bold', color: 'var(--primary-color)', marginBottom: '10px' }}>
                            {report.scores.percentage}%
                        </div>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Based on responses across all assessment domains
                        </p>
                    </div>
                </div>

                {/* Category Breakdown */}
                <div className="card">
                    <div className="card-title">📈 Category Analysis</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
                        {Object.entries(report.categoryInsights).map(([key, insight]) => (
                            <div key={key} style={{
                                padding: '15px',
                                background: 'var(--neutral-light)',
                                borderRadius: 'var(--border-radius)',
                                borderLeft: `4px solid var(--${
                                    insight.level === 'Low' ? 'success-color' :
                                    insight.level === 'Medium' ? 'warning-color' :
                                    'danger-color'
                                })`
                            }}>
                                <strong style={{ display: 'block', marginBottom: '8px', color: 'var(--text-primary)' }}>
                                    {insight.name}
                                </strong>
                                <div style={{ marginBottom: '8px' }}>
                                    <div className="progress-bar">
                                        <div
                                            className="progress-fill"
                                            style={{
                                                width: insight.percentage + '%',
                                                background: `linear-gradient(90deg, var(--${
                                                    insight.level === 'Low' ? 'success-color' :
                                                    insight.level === 'Medium' ? 'warning-color' :
                                                    'danger-color'
                                                }), var(--${
                                                    insight.level === 'Low' ? 'success-color' :
                                                    insight.level === 'Medium' ? 'warning-color' :
                                                    'danger-color'
                                                }))`
                                            }}
                                        />
                                    </div>
                                </div>
                                <small style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
                                    {insight.percentage}%
                                </small>
                                <small style={{ color: 'var(--text-secondary)' }}>
                                    {insight.message}
                                </small>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recommendations */}
                <div className="card">
                    <div className="card-title">💡 Recommendations</div>
                    <ol style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
                        {risk.recommendations.map((rec, idx) => (
                            <li key={idx} style={{ marginBottom: '10px', color: 'var(--text-secondary)' }}>
                                {rec}
                            </li>
                        ))}
                    </ol>
                </div>

                {/* Next Steps */}
                <div className="card">
                    <div className="card-title">🚀 Next Steps</div>
                    <div style={{ background: 'var(--neutral-light)', padding: '15px', borderRadius: 'var(--border-radius)', marginBottom: '15px' }}>
                        <strong style={{ display: 'block', marginBottom: '10px' }}>
                            For {report.caregiverInfo.relationship}s:
                        </strong>
                        <ul style={{ color: 'var(--text-secondary)', paddingLeft: '20px' }}>
                            <li>Share results with relevant healthcare providers</li>
                            <li>Document specific behavioral observations</li>
                            <li>Continue engaging with interactive modules for ongoing tracking</li>
                            <li>Schedule professional consultation if recommended</li>
                        </ul>
                    </div>
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button className="btn btn-primary" onClick={handleReset}>
                        Start New Assessment
                    </button>
                    <button className="btn btn-outline" onClick={() => window.print()}>
                        📄 Print Results
                    </button>
                </div>
            </div>
        );
    }

    return null;
};
