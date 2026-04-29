/**
 * Game Module Component - Interactive cognitive games
 */

const GameModule = () => {
    const [currentGame, setCurrentGame] = React.useState(null);
    const [gameState, setGameState] = React.useState('selection'); // selection, playing, results
    const [patternGame, setPatternGame] = React.useState({
        pattern: [],
        userPattern: [],
        level: 1,
        score: 0,
        mistakes: 0,
        startTime: null
    });
    const [trackingGame, setTrackingGame] = React.useState({
        targetHits: 0,
        misses: 0,
        startTime: null,
        duration: 30, // seconds
        targetPosition: { x: 50, y: 50 },
        targetSize: 86,
        liveScore: 0
    });
    const [reactionGame, setReactionGame] = React.useState({
        trials: [],
        currentTrial: 0,
        totalTrials: 5,
        ready: false,
        startTime: null
    });
    const [patternHint, setPatternHint] = React.useState('Memorize the highlighted tiles before tapping.');

    const trackingTimerRef = React.useRef(null);
    const trackingMotionRef = React.useRef(null);
    const reactionTimeoutRef = React.useRef([]);

    /**
     * Start Pattern Memory Game
     */
    const startPatternGame = () => {
        const pattern = GameLogic.PatternGame.generatePattern(0);
        setPatternGame({
            pattern,
            userPattern: [],
            level: 1,
            score: 0,
            mistakes: 0,
            startTime: Date.now(),
            showPattern: true,
            activePatternIndex: -1
        });
        setPatternHint('Memorize the sequence, then repeat it.');
        setCurrentGame('pattern');
        setGameState('playing');
        playPatternSequence(pattern);
        VoiceManager.giveInstruction(VoiceManager.gameGuidance.patternGame.welcome).catch(() => {});
    };

    /**
     * Show pattern sequence briefly before user taps
     */
    const playPatternSequence = (pattern) => {
        pattern.forEach((tileIndex, i) => {
            const timeout = setTimeout(() => {
                setPatternGame(prev => ({
                    ...prev,
                    activePatternIndex: tileIndex,
                    showPattern: true
                }));
            }, 700 * i + 250);
            reactionTimeoutRef.current.push(timeout);

            const hideTimeout = setTimeout(() => {
                setPatternGame(prev => ({
                    ...prev,
                    activePatternIndex: -1
                }));
            }, 700 * i + 550);
            reactionTimeoutRef.current.push(hideTimeout);
        });

        const doneTimeout = setTimeout(() => {
            setPatternGame(prev => ({
                ...prev,
                showPattern: false,
                activePatternIndex: -1,
                userPattern: []
            }));
            setPatternHint('Now tap the tiles in the same order.');
        }, 700 * pattern.length + 400);
        reactionTimeoutRef.current.push(doneTimeout);
    };

    /**
     * Handle pattern tile click
     */
    const handlePatternClick = (index) => {
        if (gameState !== 'playing' || currentGame !== 'pattern' || patternGame.showPattern) return;

        const newUserPattern = [...patternGame.userPattern, index];
        setPatternGame(prev => ({
            ...prev,
            userPattern: newUserPattern
        }));

        // Check if user pattern matches the game pattern so far
        if (patternGame.pattern[newUserPattern.length - 1] === index) {
            if (newUserPattern.length === patternGame.pattern.length) {
                // Level complete!
                const newLevel = patternGame.level + 1;
                const newPattern = GameLogic.PatternGame.generatePattern(newLevel - 1);
                const score = GameLogic.PatternGame.calculateScore(newPattern.length, Date.now() - patternGame.startTime, patternGame.mistakes);
                
                setPatternGame(prev => ({
                    ...prev,
                    pattern: newPattern,
                    userPattern: [],
                    level: newLevel,
                    score: prev.score + score,
                    showPattern: true,
                    activePatternIndex: -1
                }));
                setPatternHint('Great! Next pattern coming up...');
                playPatternSequence(newPattern);
                VoiceManager.giveInstruction(VoiceManager.gameGuidance.patternGame.levelUp).catch(() => {});
            }
        } else {
            // Wrong!
            const newMistakes = patternGame.mistakes + 1;
            setPatternGame(prev => ({
                ...prev,
                mistakes: newMistakes,
                userPattern: []
            }));
            setPatternHint('Try again. Watch and repeat carefully.');
            VoiceManager.giveInstruction(VoiceManager.gameGuidance.patternGame.incorrect).catch(() => {});

            if (newMistakes >= 3) {
                endPatternGame();
            }
        }
    };

    /**
     * End pattern game
     */
    const endPatternGame = () => {
        const timeSpent = Date.now() - patternGame.startTime;
        const focusScore = GameLogic.PatternGame.calculateFocus(patternGame.mistakes, patternGame.pattern.length);
        const engagementScore = GameLogic.PatternGame.calculateEngagement(timeSpent, patternGame.level - 1);

        const gameResult = {
            gameType: 'pattern_memory',
            level: patternGame.level - 1,
            score: patternGame.score,
            focusScore,
            engagementScore,
            mistakes: patternGame.mistakes,
            timeSpent,
            timestamp: new Date().toISOString()
        };

        StorageManager.saveGameScore(gameResult);
        setGameState('results');
        VoiceManager.giveInstruction(VoiceManager.gameGuidance.patternGame.gameOver).catch(() => {});
    };

    /**
     * Start Tracking Game
     */
    const startTrackingGame = () => {
        clearGameTimers();

        setTrackingGame({
            targetHits: 0,
            misses: 0,
            startTime: Date.now(),
            duration: 30,
            targetPosition: { x: 50, y: 50 },
            targetSize: 86,
            liveScore: 0
        });
        setCurrentGame('tracking');
        setGameState('playing');
        VoiceManager.giveInstruction(VoiceManager.gameGuidance.trackingGame.welcome).catch(() => {});

        // Timer for game duration
        const endTime = Date.now() + 30000;
        trackingTimerRef.current = setInterval(() => {
            if (Date.now() >= endTime) {
                clearGameTimers();
                endTrackingGame();
            } else {
                setTrackingGame(prev => ({
                    ...prev,
                    duration: Math.ceil((endTime - Date.now()) / 1000)
                }));
            }
        }, 250);

        // Move target continuously for real visual tracking challenge.
        trackingMotionRef.current = setInterval(() => {
            setTrackingGame(prev => ({
                ...prev,
                targetPosition: {
                    x: Math.random() * 76 + 12,
                    y: Math.random() * 72 + 14
                }
            }));
        }, 1500);
    };

    /**
     * Handle tracking arena tap (miss)
     */
    const handleTrackingArenaTap = () => {
        if (gameState !== 'playing' || currentGame !== 'tracking') return;

        setTrackingGame(prev => {
            const misses = prev.misses + 1;
            return {
                ...prev,
                misses,
                liveScore: Math.max(0, (prev.targetHits * 20) - (misses * 5))
            };
        });
        VoiceManager.giveInstruction(VoiceManager.gameGuidance.trackingGame.miss).catch(() => {});
    };

    /**
     * Handle tracking target tap (hit)
     */
    const handleTrackingTargetTap = (event) => {
        event.stopPropagation();
        if (gameState !== 'playing' || currentGame !== 'tracking') return;

        setTrackingGame(prev => {
            const targetHits = prev.targetHits + 1;
            return {
                ...prev,
                targetHits,
                liveScore: Math.max(0, (targetHits * 20) - (prev.misses * 5))
            };
        });

        // Move to a new position after successful hit.
        setTrackingGame(prev => ({
            ...prev,
            targetPosition: {
                x: Math.random() * 76 + 12,
                y: Math.random() * 72 + 14
            }
        }));

        VoiceManager.giveInstruction(VoiceManager.gameGuidance.trackingGame.hit).catch(() => {});
    };

    /**
     * End tracking game
     */
    const endTrackingGame = () => {
        clearGameTimers();

        const accuracy = trackingGame.targetHits / (trackingGame.targetHits + trackingGame.misses) * 100 || 0;
        const timeSpent = Date.now() - trackingGame.startTime;
        const score = GameLogic.TrackingGame.calculateScore(trackingGame.targetHits, accuracy, 350, timeSpent);

        const gameResult = {
            gameType: 'object_tracking',
            hits: trackingGame.targetHits,
            misses: trackingGame.misses,
            accuracy: Math.round(accuracy),
            score,
            timeSpent,
            timestamp: new Date().toISOString()
        };

        StorageManager.saveGameScore(gameResult);
        setGameState('results');
        VoiceManager.giveInstruction(VoiceManager.gameGuidance.trackingGame.gameOver).catch(() => {});
    };

    /**
     * Start Reaction Time Game
     */
    const startReactionGame = () => {
        clearGameTimers();

        setReactionGame({
            trials: [],
            currentTrial: 0,
            totalTrials: 5,
            ready: false,
            startTime: null
        });
        setCurrentGame('reaction');
        setGameState('playing');
        VoiceManager.giveInstruction(VoiceManager.gameGuidance.reactionGame.welcome).catch(() => {});

        const timeout = setTimeout(() => {
            prepareReactionTrial(0);
        }, 2000);
        reactionTimeoutRef.current.push(timeout);
    };

    /**
     * Prepare reaction trial
     */
    const prepareReactionTrial = (trialIndex) => {
        if (trialIndex >= 5) {
            endReactionGame();
            return;
        }

        const delay = GameLogic.ReactionGame.generateStimulus(0);

        const timeout = setTimeout(() => {
            VoiceManager.giveInstruction(VoiceManager.gameGuidance.reactionGame.targetAppeared).catch(() => {});
            setReactionGame(prev => ({
                ...prev,
                ready: true,
                startTime: Date.now()
            }));
        }, delay);
        reactionTimeoutRef.current.push(timeout);
    };

    /**
     * Handle reaction tap
     */
    const handleReactionTap = () => {
        if (!reactionGame.ready || gameState !== 'playing') return;

        const reactionTime = Date.now() - reactionGame.startTime;
        setReactionGame(prev => ({
            ...prev,
            trials: [...prev.trials, reactionTime],
            ready: false,
            currentTrial: prev.currentTrial + 1
        }));

        if (reactionGame.currentTrial + 1 >= 5) {
            const timeout = setTimeout(() => endReactionGame(), 1000);
            reactionTimeoutRef.current.push(timeout);
        } else {
            const timeout = setTimeout(() => prepareReactionTrial(reactionGame.currentTrial + 1), 2000);
            reactionTimeoutRef.current.push(timeout);
        }
    };

    /**
     * End reaction game
     */
    const endReactionGame = () => {
        clearGameTimers();

        const avgReaction = reactionGame.trials.reduce((a, b) => a + b, 0) / reactionGame.trials.length;
        const consistency = GameLogic.ReactionGame.calculateConsistency(reactionGame.trials);
        const score = GameLogic.ReactionGame.calculateReactionScore(reactionGame.trials, 0);

        const gameResult = {
            gameType: 'reaction_time',
            trials: reactionGame.trials,
            averageReaction: Math.round(avgReaction),
            consistency,
            score,
            timestamp: new Date().toISOString()
        };

        StorageManager.saveGameScore(gameResult);
        setGameState('results');
        VoiceManager.giveInstruction(VoiceManager.gameGuidance.reactionGame.gameOver).catch(() => {});
    };

    /**
     * Reset to game selection
     */
    const resetGames = () => {
        clearGameTimers();
        setGameState('selection');
        setCurrentGame(null);
        setPatternHint('Memorize the highlighted tiles before tapping.');
    };

    /**
     * Clear all timers/timeouts used by game loops.
     */
    const clearGameTimers = () => {
        if (trackingTimerRef.current) clearInterval(trackingTimerRef.current);
        if (trackingMotionRef.current) clearInterval(trackingMotionRef.current);
        trackingTimerRef.current = null;
        trackingMotionRef.current = null;

        reactionTimeoutRef.current.forEach(timeoutId => clearTimeout(timeoutId));
        reactionTimeoutRef.current = [];
    };

    React.useEffect(() => {
        return () => {
            clearGameTimers();
        };
    }, []);

    return (
        <div>
            <div className="section-title">
                🎮 Interactive Cognitive Games
            </div>

            {gameState === 'selection' && (
                <>
                    <div className="card">
                        <div className="card-subtitle">
                            Select a game to play. These games help assess focus, reaction time, and attention span.
                        </div>
                    </div>

                    <div className="dashboard-grid">
                        {/* Pattern Memory Game */}
                        <div className="card">
                            <div className="card-title">🧩 Pattern Memory</div>
                            <p style={{ marginBottom: '15px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                                Watch and remember a sequence of lights, then tap them in the same order. 
                                The pattern gets longer each level.
                            </p>
                            <button className="btn btn-primary btn-block" onClick={startPatternGame}>
                                Play Pattern Game
                            </button>
                        </div>

                        {/* Object Tracking Game */}
                        <div className="card">
                            <div className="card-title">🎯 Object Tracking</div>
                            <p style={{ marginBottom: '15px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                                Track a moving object on the screen and tap it as many times as possible. 
                                Tests visual tracking and reaction speed.
                            </p>
                            <button className="btn btn-primary btn-block" onClick={startTrackingGame}>
                                Play Tracking Game
                            </button>
                        </div>

                        {/* Reaction Time Game */}
                        <div className="card">
                            <div className="card-title">⚡ Reaction Time</div>
                            <p style={{ marginBottom: '15px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                                Tap as quickly as possible when the target appears. 
                                Measures response speed and consistency.
                            </p>
                            <button className="btn btn-primary btn-block" onClick={startReactionGame}>
                                Play Reaction Game
                            </button>
                        </div>
                    </div>
                </>
            )}

            {gameState === 'playing' && currentGame === 'pattern' && (
                <div className="card game-shell">
                    <div className="game-header" style={{ marginBottom: '20px' }}>
                        <h3 style={{ marginBottom: '10px' }}>🧩 Pattern Memory Game</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Follow the pattern of lights. Level: {patternGame.level}
                        </p>
                        <p className="pattern-hint">{patternHint}</p>
                    </div>

                    <div className="game-stats">
                        <div className="stat-box">
                            <div className="stat-label">Score</div>
                            <div className="stat-value">{patternGame.score}</div>
                        </div>
                        <div className="stat-box">
                            <div className="stat-label">Level</div>
                            <div className="stat-value">{patternGame.level}</div>
                        </div>
                        <div className="stat-box">
                            <div className="stat-label">Mistakes</div>
                            <div className="stat-value">{patternGame.mistakes}/3</div>
                        </div>
                    </div>

                    <div className="game-board" style={{ marginTop: '30px' }}>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(index => (
                            <button
                                key={index}
                                className={`game-tile ${
                                    patternGame.activePatternIndex === index ? 'active' : ''
                                }`}
                                onClick={() => handlePatternClick(index)}
                                disabled={patternGame.showPattern}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>

                    <button className="btn btn-warning" onClick={endPatternGame} style={{ marginTop: '20px' }}>
                        End Game
                    </button>
                </div>
            )}

            {gameState === 'playing' && currentGame === 'tracking' && (
                <div className="card game-shell">
                    <div className="game-header" style={{ marginBottom: '20px' }}>
                        <h3 style={{ marginBottom: '10px' }}>🎯 Object Tracking Game</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Tap the moving target as many times as you can before time runs out.
                        </p>
                    </div>

                    <div className="game-stats">
                        <div className="stat-box">
                            <div className="stat-label">Score</div>
                            <div className="stat-value">{trackingGame.liveScore}</div>
                        </div>
                        <div className="stat-box">
                            <div className="stat-label">Hits</div>
                            <div className="stat-value">{trackingGame.targetHits}</div>
                        </div>
                        <div className="stat-box">
                            <div className="stat-label">Misses</div>
                            <div className="stat-value">{trackingGame.misses}</div>
                        </div>
                        <div className="stat-box">
                            <div className="stat-label">Time Left</div>
                            <div className="stat-value">{trackingGame.duration}s</div>
                        </div>
                    </div>

                    <div className="tracking-arena" onClick={handleTrackingArenaTap}>
                        <div
                            className="tracking-target"
                            style={{
                                left: trackingGame.targetPosition.x + '%',
                                top: trackingGame.targetPosition.y + '%',
                                width: trackingGame.targetSize + 'px',
                                height: trackingGame.targetSize + 'px'
                            }}
                            onClick={handleTrackingTargetTap}
                        />
                    </div>
                </div>
            )}

            {gameState === 'playing' && currentGame === 'reaction' && (
                <div className="card game-shell">
                    <div className="game-header" style={{ marginBottom: '20px' }}>
                        <h3 style={{ marginBottom: '10px' }}>⚡ Reaction Time Game</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            {reactionGame.ready ? 'TAP NOW!' : 'Get ready...'}
                        </p>
                    </div>

                    <div className="game-stats">
                        <div className="stat-box">
                            <div className="stat-label">Trial</div>
                            <div className="stat-value">{reactionGame.currentTrial + 1}/5</div>
                        </div>
                        <div className="stat-box">
                            <div className="stat-label">Status</div>
                            <div className="stat-value" style={{ fontSize: '14px' }}>
                                {reactionGame.ready ? '🟢 Ready' : '⏳ Wait'}
                            </div>
                        </div>
                    </div>

                    <button
                        className={`btn ${reactionGame.ready ? 'btn-success' : 'btn-secondary'} btn-block`}
                        onClick={handleReactionTap}
                        style={{ marginTop: '20px', padding: '40px', fontSize: '18px' }}
                    >
                        {reactionGame.ready ? '⚡ TAP NOW!' : '⏳ Waiting for signal...'}
                    </button>
                </div>
            )}

            {gameState === 'results' && (
                <div className="card">
                    <div style={{ textAlign: 'center' }}>
                        <h3 style={{ marginBottom: '20px', fontSize: '24px' }}>🎉 Game Complete!</h3>
                        <p style={{ marginBottom: '30px', color: 'var(--text-secondary)' }}>
                            Your results have been saved to your dashboard.
                        </p>
                        <button className="btn btn-primary" onClick={resetGames}>
                            Back to Game Selection
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
