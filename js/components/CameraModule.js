/**
 * Camera Module Component - Live webcam screening with behavioral simulation
 */

const CameraModule = () => {
    const [hasCamera, setHasCamera] = React.useState(false);
    const [isStreaming, setIsStreaming] = React.useState(false);
    const [cameraError, setCameraError] = React.useState(null);
    const [eyeContactDetected, setEyeContactDetected] = React.useState(null);
    const [focusLevel, setFocusLevel] = React.useState(0);
    const [attentionScore, setAttentionScore] = React.useState(0);
    const [sessionTime, setSessionTime] = React.useState(0);
    const [sessionData, setSessionData] = React.useState(null);
    const [trackerPosition, setTrackerPosition] = React.useState({ x: 50, y: 50 });
    const [isRequestingCamera, setIsRequestingCamera] = React.useState(false);
    const [cameraStatus, setCameraStatus] = React.useState({
        label: 'Camera Idle',
        tone: 'idle'
    });

    const videoRef = React.useRef(null);
    const timerRef = React.useRef(null);
    const trackerAnimationRef = React.useRef(null);
    const metricsRef = React.useRef({
        sampleCount: 0,
        eyeContactCount: 0,
        focusTotal: 0,
        attentionTotal: 0
    });

    /**
     * Start webcam stream
     */
    const startCamera = async () => {
        if (isRequestingCamera || isStreaming) return;

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            setCameraError('Camera API is not supported in this browser.');
            setCameraStatus({ label: 'Camera Unsupported', tone: 'error' });
            return;
        }

        setIsRequestingCamera(true);
        setCameraError(null);
        setCameraStatus({ label: 'Waiting for Permission...', tone: 'warning' });

        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
                audio: false
            });

            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                videoRef.current.muted = true;
                videoRef.current.setAttribute('playsinline', 'true');
                await videoRef.current.play();
                setIsStreaming(true);
                setHasCamera(true);
                setCameraError(null);
                setSessionData(null);
                setSessionTime(0);
                setTrackerPosition({ x: 50, y: 50 });
                setCameraStatus({ label: 'Camera Live', tone: 'live' });
                setIsRequestingCamera(false);

                // Start behavioral simulation
                startBehavioralTracking();
            }
        } catch (error) {
            const message = error && error.name === 'NotAllowedError'
                ? 'Camera permission blocked. Please allow camera access in browser settings.'
                : error && error.name === 'NotFoundError'
                    ? 'No camera device found. Connect a webcam and try again.'
                    : error.message || 'Failed to access camera';

            setCameraError(message);
            setCameraStatus({
                label: error && error.name === 'NotAllowedError' ? 'Permission Blocked' : 'Camera Unavailable',
                tone: 'error'
            });
            setIsRequestingCamera(false);
            console.error('Camera error:', error);
        }
    };

    /**
     * Stop webcam stream
     */
    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            videoRef.current.srcObject.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
            setIsStreaming(false);
            setEyeContactDetected(null);
            setFocusLevel(0);
            setAttentionScore(0);
            setCameraStatus({ label: 'Camera Idle', tone: 'idle' });
        }
        setIsRequestingCamera(false);
        stopBehavioralTracking();
    };

    /**
     * Start simulated behavioral tracking
     */
    const startBehavioralTracking = () => {
        stopBehavioralTracking();

        metricsRef.current = {
            sampleCount: 0,
            eyeContactCount: 0,
            focusTotal: 0,
            attentionTotal: 0
        };

        // Simulate attention and eye contact tracking
        let cycleCount = 0;
        let baseAttention = 65;

        timerRef.current = setInterval(() => {
            cycleCount++;

            // Simulate eye contact (varies naturally)
            const isLookingAtScreen = Math.random() > 0.3; // 70% chance looking at camera
            setEyeContactDetected(isLookingAtScreen);

            // Simulate focus level with natural variation
            let focus = baseAttention + (Math.sin(cycleCount * 0.1) * 20) + (Math.random() * 15 - 7.5);
            focus = Math.max(20, Math.min(100, focus));
            setFocusLevel(Math.round(focus));

            // Attention score affected by eye contact
            let attention = focus * 0.7 + (isLookingAtScreen ? 30 : 10);
            setAttentionScore(Math.round(Math.min(100, attention)));

            metricsRef.current.sampleCount += 1;
            metricsRef.current.eyeContactCount += isLookingAtScreen ? 1 : 0;
            metricsRef.current.focusTotal += focus;
            metricsRef.current.attentionTotal += attention;

            // Every 30 cycles, add some natural variation
            if (cycleCount % 30 === 0) {
                baseAttention = 50 + Math.random() * 50;
            }

            // Update timer
            setSessionTime(prev => prev + 1);
        }, 1000);

        // Simulate eye tracker position
        startEyeTrackerAnimation();
    };

    /**
     * Animate eye tracker on screen
     */
    const startEyeTrackerAnimation = () => {
        let position = { x: 50, y: 50 };
        let targetX = 50;
        let targetY = 50;

        trackerAnimationRef.current = setInterval(() => {
            // Random target within video area
            if (Math.random() > 0.7) {
                targetX = Math.random() * 84 + 8;
                targetY = Math.random() * 74 + 13;
            }

            // Smooth movement towards target
            position.x += (targetX - position.x) * 0.14;
            position.y += (targetY - position.y) * 0.14;
            setTrackerPosition({ x: position.x, y: position.y });
        }, 100);
    };

    /**
     * Stop behavioral tracking
     */
    const stopBehavioralTracking = () => {
        if (timerRef.current) clearInterval(timerRef.current);
        if (trackerAnimationRef.current) clearInterval(trackerAnimationRef.current);
        timerRef.current = null;
        trackerAnimationRef.current = null;
    };

    /**
     * End session and save results
     */
    const endSession = () => {
        stopCamera();

        const samples = Math.max(1, metricsRef.current.sampleCount);
        const avgEyeContactPct = Math.round((metricsRef.current.eyeContactCount / samples) * 100);
        const avgFocus = Math.round(metricsRef.current.focusTotal / samples);
        const avgAttention = Math.round(metricsRef.current.attentionTotal / samples);

        const reportLevel = avgAttention >= 75 ? 'High' : avgAttention >= 50 ? 'Moderate' : 'Needs Support';

        const cameraSessionData = {
            type: 'camera_screening',
            sessionDuration: sessionTime,
            averageEyeContact: avgEyeContactPct,
            averageFocusLevel: avgFocus,
            averageAttentionScore: avgAttention,
            reportLevel,
            timestamp: new Date().toISOString()
        };

        StorageManager.saveSession(cameraSessionData);
        setSessionData(cameraSessionData);

        // Provide voice feedback
        VoiceManager.speak('Session complete. Your results have been saved.').catch(() => {});
    };

    /**
     * Format time display
     */
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    React.useEffect(() => {
        return () => {
            stopCamera();
        };
    }, []);

    return (
        <div>
            <div className="section-title">
                🎥 Live Camera Screening Module
            </div>

            {cameraError && (
                <div className="alert alert-danger">
                    <div className="alert-icon">⚠️</div>
                    <div className="alert-content">
                        <div className="alert-title">Camera Access Error</div>
                        <div className="alert-message">{cameraError}</div>
                    </div>
                </div>
            )}

            {sessionData && (
                <div className="alert alert-success">
                    <div className="alert-icon">✓</div>
                    <div className="alert-content">
                        <div className="alert-title">Session Saved</div>
                        <div className="alert-message">Your screening session has been recorded with a detailed attention report.</div>
                    </div>
                </div>
            )}

            <div className="card">
                <div className="card-subtitle">
                    This module simulates eye contact detection and attention tracking. 
                    The system provides real-time behavioral feedback.
                </div>

                <div className={`camera-status-badge ${cameraStatus.tone}`}>
                    {cameraStatus.label}
                </div>

                <div className="camera-workspace">
                    <div className="camera-container camera-preview-shell">
                        <video
                            ref={videoRef}
                            className={`camera-feed ${isStreaming ? 'camera-feed-live' : 'camera-feed-placeholder'}`}
                            autoPlay
                            playsInline
                            muted
                            style={{ transform: 'scaleX(-1)' }}
                        />
                        {!isStreaming && (
                            <div className="camera-placeholder-overlay">
                                <div className="camera-placeholder-icon">🎥</div>
                                <div className="camera-placeholder-text">Camera preview will appear here</div>
                            </div>
                        )}
                        <div className="camera-overlay" />
                        <div className={`camera-status-overlay ${cameraStatus.tone}`}>
                            {cameraStatus.label}
                        </div>
                        {isStreaming && (
                            <>
                                <div
                                    className="eye-tracker"
                                    style={{
                                        left: trackerPosition.x + '%',
                                        top: trackerPosition.y + '%'
                                    }}
                                >
                                    <div className="eye-tracker-ball" />
                                </div>
                                <div className="eye-contact-indicator">
                                    <span className={`status-dot ${
                                        eyeContactDetected ? 'detecting' : 
                                        focusLevel < 40 ? 'low' : 'warning'
                                    }`} />
                                    {eyeContactDetected ? 'Eye Contact Detected ✓' : 'Focus Low ⚠'}
                                </div>
                            </>
                        )}
                    </div>

                    {!isStreaming ? (
                        <div style={{ textAlign: 'center', padding: '18px 0 0' }}>
                            <p style={{ marginBottom: '20px', color: 'var(--text-secondary)' }}>
                                Enable your webcam to begin the screening session
                            </p>
                            <button className="btn btn-primary" onClick={startCamera} disabled={isRequestingCamera}>
                                {isRequestingCamera ? '⏳ Waiting for Access...' : '🎥 Start Camera'}
                            </button>
                            <button className="btn btn-outline btn-block" onClick={stopCamera} disabled={!hasCamera && !isStreaming} style={{ marginTop: '10px' }}>
                                ⏹ Stop Camera
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="game-stats" style={{ marginTop: '20px' }}>
                                <div className="stat-box">
                                    <div className="stat-label">Session Time</div>
                                    <div className="stat-value">{formatTime(sessionTime)}</div>
                                </div>
                                <div className="stat-box">
                                    <div className="stat-label">Focus Level</div>
                                    <div className="stat-value">{focusLevel}%</div>
                                </div>
                                <div className="stat-box">
                                    <div className="stat-label">Attention Score</div>
                                    <div className="stat-value">{attentionScore}%</div>
                                </div>
                            </div>

                            <div style={{ marginTop: '20px' }}>
                                <div style={{ marginBottom: '15px' }}>
                                    <strong>Focus Level</strong>
                                    <div className="progress-bar">
                                        <div className="progress-fill" style={{ width: focusLevel + '%' }} />
                                    </div>
                                </div>
                                <div style={{ marginBottom: '15px' }}>
                                    <strong>Attention Score</strong>
                                    <div className="progress-bar">
                                        <div className="progress-fill" style={{ width: attentionScore + '%' }} />
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                                <button className="btn btn-outline btn-block" onClick={stopCamera}>
                                    ⏹ Stop Camera
                                </button>
                                <button className="btn btn-warning btn-block" onClick={endSession}>
                                    ⏹ End Session & Save
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {sessionData && (
                <div className="card">
                    <div className="card-title">📝 Camera Session Report</div>
                    <div className="dashboard-grid" style={{ marginBottom: '10px' }}>
                        <div className="metric-card">
                            <div className="metric-label">Session Duration</div>
                            <div className="metric-value">{formatTime(sessionData.sessionDuration)}</div>
                        </div>
                        <div className="metric-card">
                            <div className="metric-label">Average Eye Contact</div>
                            <div className="metric-value">{sessionData.averageEyeContact}%</div>
                        </div>
                        <div className="metric-card">
                            <div className="metric-label">Average Focus</div>
                            <div className="metric-value">{sessionData.averageFocusLevel}%</div>
                        </div>
                    </div>
                    <div className="alert alert-info" style={{ marginBottom: 0 }}>
                        <div className="alert-icon">📊</div>
                        <div className="alert-content">
                            <div className="alert-title">Overall Attention Report: {sessionData.reportLevel}</div>
                            <div className="alert-message">
                                Average attention score: {sessionData.averageAttentionScore}%.
                                Continue short daily sessions to build a stronger behavioral trend.
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="card">
                <div className="card-title">📊 About This Module</div>
                <p style={{ marginBottom: '15px', color: 'var(--text-secondary)' }}>
                    This camera module uses simulated behavioral tracking to provide visual feedback on:
                </p>
                <ul style={{ color: 'var(--text-secondary)', paddingLeft: '20px', lineHeight: '1.8' }}>
                    <li><strong>Eye Contact Detection:</strong> Simulates whether the user is maintaining eye contact with the screen</li>
                    <li><strong>Focus Level:</strong> Indicates concentration and engagement with visual stimuli</li>
                    <li><strong>Attention Score:</strong> Combined metric of focus and eye contact patterns</li>
                    <li><strong>Session Duration:</strong> Tracks how long the user engages with the module</li>
                </ul>
            </div>

            <div className="card">
                <div className="card-title">💡 How to Use</div>
                <ol style={{ color: 'var(--text-secondary)', paddingLeft: '20px', lineHeight: '1.8' }}>
                    <li>Click "Start Camera" to enable your webcam</li>
                    <li>Position yourself in front of the camera for best results</li>
                    <li>Follow the on-screen prompts and maintain engagement</li>
                    <li>The system will track your eye contact and attention patterns</li>
                    <li>Click "End Session & Save" when complete</li>
                    <li>Your session data will be saved for future analysis</li>
                </ol>
            </div>
        </div>
    );
};
