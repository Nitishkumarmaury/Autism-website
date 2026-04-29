/**
 * Dashboard Component - Central hub for viewing all data and insights
 */

const Dashboard = () => {
    const [summaryStats, setSummaryStats] = React.useState(null);
    const [gameStats, setGameStats] = React.useState(null);
    const [latestScreening, setLatestScreening] = React.useState(null);
    const [chartInitialized, setChartInitialized] = React.useState(false);

    React.useEffect(() => {
        // Load dashboard data
        const stats = StorageManager.getSummaryStatistics();
        setSummaryStats(stats);

        const gameData = StorageManager.getGameStatistics();
        setGameStats(gameData);

        const screening = StorageManager.getLatestScreeningResult();
        setLatestScreening(screening);

        // Initialize charts
        setTimeout(() => {
            initializeCharts();
        }, 500);
    }, []);

    /**
     * Initialize Chart.js charts
     */
    const initializeCharts = () => {
        // Game Performance Chart
        const gameScores = StorageManager.getGameScores();
        if (gameScores.length > 0 && document.getElementById('gamePerformanceChart')) {
            const ctx = document.getElementById('gamePerformanceChart').getContext('2d');
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: gameScores.map((_, idx) => `Game ${idx + 1}`).slice(-10),
                    datasets: [{
                        label: 'Game Score',
                        data: gameScores.map(g => g.score || 0).slice(-10),
                        borderColor: '#00897b',
                        backgroundColor: 'rgba(0, 137, 123, 0.1)',
                        borderWidth: 2,
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: true,
                            labels: { color: '#666' }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 100,
                            ticks: { color: '#666' }
                        },
                        x: {
                            ticks: { color: '#666' }
                        }
                    }
                }
            });
        }

        // Screening Risk Levels Chart
        const screeningResults = StorageManager.getScreeningResults();
        if (screeningResults.length > 0 && document.getElementById('riskLevelChart')) {
            const riskCounts = { low: 0, medium: 0, high: 0 };
            screeningResults.forEach(result => {
                const level = result.riskAssessment?.level || 'unknown';
                if (riskCounts.hasOwnProperty(level)) {
                    riskCounts[level]++;
                }
            });

            const ctx = document.getElementById('riskLevelChart').getContext('2d');
            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Low Risk', 'Medium Risk', 'High Risk'],
                    datasets: [{
                        data: [riskCounts.low, riskCounts.medium, riskCounts.high],
                        backgroundColor: ['#66bb6a', '#ffa726', '#ef5350'],
                        borderColor: 'white',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { color: '#666' }
                        }
                    }
                }
            });
        }

        // Activity Timeline Chart
        if (document.getElementById('activityChart')) {
            const sessions = StorageManager.getSessions();
            const last7Days = {};
            for (let i = 6; i >= 0; i--) {
                const date = new Date();
                date.setDate(date.getDate() - i);
                const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                last7Days[dateStr] = 0;
            }

            sessions.forEach(session => {
                const date = new Date(session.timestamp);
                const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                if (last7Days.hasOwnProperty(dateStr)) {
                    last7Days[dateStr]++;
                }
            });

            const ctx = document.getElementById('activityChart').getContext('2d');
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: Object.keys(last7Days),
                    datasets: [{
                        label: 'Sessions',
                        data: Object.values(last7Days),
                        backgroundColor: '#5e92f3',
                        borderColor: '#00897b',
                        borderWidth: 1,
                        borderRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: true, labels: { color: '#666' } }
                    },
                    scales: {
                        y: { beginAtZero: true, ticks: { color: '#666' } },
                        x: { ticks: { color: '#666' } }
                    }
                }
            });
        }

        setChartInitialized(true);
    };

    /**
     * Export data as JSON
     */
    const handleExportData = () => {
        const data = StorageManager.exportData();
        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `asd-screening-data-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    /**
     * Clear all data with confirmation
     */
    const handleClearData = () => {
        if (confirm('Are you sure? This will delete all your data permanently.')) {
            StorageManager.clearAllData();
            window.location.reload();
        }
    };

    if (!summaryStats) {
        return <div className="card"><p>Loading dashboard...</p></div>;
    }

    return (
        <div>
            <div className="section-title">
                📊 Dashboard & Analytics
            </div>

            {/* Welcome Message */}
            <div className="alert alert-success">
                <div className="alert-icon">👋</div>
                <div className="alert-content">
                    <div className="alert-title">Welcome to Your Dashboard</div>
                    <div className="alert-message">
                        Here you can view your screening history, game performance, and behavioral trends. 
                        Remember, this platform is for educational and screening purposes only.
                    </div>
                </div>
            </div>

            {/* Summary Metrics */}
            <div className="dashboard-grid">
                <div className="metric-card">
                    <div className="metric-icon">📊</div>
                    <div className="metric-label">Total Sessions</div>
                    <div className="metric-value">{summaryStats.totalSessions}</div>
                    <div className="metric-status high">Active User</div>
                </div>

                <div className="metric-card">
                    <div className="metric-icon">🎮</div>
                    <div className="metric-label">Games Played</div>
                    <div className="metric-value">{summaryStats.totalGames}</div>
                    <div className="metric-status" style={{
                        background: 'rgba(102, 187, 106, 0.1)',
                        color: 'var(--success-color)'
                    }}>Keep Going!</div>
                </div>

                <div className="metric-card">
                    <div className="metric-icon">📋</div>
                    <div className="metric-label">Screenings Done</div>
                    <div className="metric-value">{summaryStats.totalScreenings}</div>
                    <div className="metric-status low">
                        {summaryStats.riskAssessment}
                    </div>
                </div>

                <div className="metric-card">
                    <div className="metric-icon">📈</div>
                    <div className="metric-label">Sessions/Week</div>
                    <div className="metric-value">{summaryStats.averageSessionsPerWeek}</div>
                    <div className="metric-status medium">Consistent</div>
                </div>
            </div>

            {/* Latest Screening Results */}
            {latestScreening && (
                <div className="card">
                    <div className="card-title">🎯 Latest Screening Assessment</div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '10px' }}>Risk Level</p>
                            <div style={{
                                padding: '20px',
                                background: latestScreening.riskAssessment.level === 'low' ? 'rgba(102, 187, 106, 0.1)' :
                                           latestScreening.riskAssessment.level === 'medium' ? 'rgba(255, 167, 38, 0.1)' :
                                           'rgba(239, 83, 80, 0.1)',
                                borderRadius: 'var(--border-radius)',
                                textAlign: 'center'
                            }}>
                                <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--primary-color)' }}>
                                    {latestScreening.riskAssessment.label}
                                </div>
                            </div>
                        </div>
                        <div>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '10px' }}>Overall Score</p>
                            <div style={{
                                padding: '20px',
                                background: 'var(--neutral-light)',
                                borderRadius: 'var(--border-radius)',
                                textAlign: 'center'
                            }}>
                                <div style={{ fontSize: '36px', fontWeight: 'bold', color: 'var(--primary-color)' }}>
                                    {latestScreening.scores.percentage}%
                                </div>
                                <small style={{ color: 'var(--text-secondary)' }}>
                                    Assessment Date: {new Date(latestScreening.reportDate).toLocaleDateString()}
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Game Statistics */}
            {gameStats && (
                <div className="card">
                    <div className="card-title">🎮 Game Performance</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
                        <div style={{ padding: '15px', background: 'var(--neutral-light)', borderRadius: 'var(--border-radius)' }}>
                            <small style={{ color: 'var(--text-secondary)' }}>Avg Score</small>
                            <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--primary-color)', marginTop: '5px' }}>
                                {gameStats.averageScore}
                            </div>
                        </div>
                        <div style={{ padding: '15px', background: 'var(--neutral-light)', borderRadius: 'var(--border-radius)' }}>
                            <small style={{ color: 'var(--text-secondary)' }}>Best Score</small>
                            <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--success-color)', marginTop: '5px' }}>
                                {gameStats.bestScore}
                            </div>
                        </div>
                        <div style={{ padding: '15px', background: 'var(--neutral-light)', borderRadius: 'var(--border-radius)' }}>
                            <small style={{ color: 'var(--text-secondary)' }}>Avg Reaction</small>
                            <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--primary-color)', marginTop: '5px' }}>
                                {gameStats.averageTime}ms
                            </div>
                        </div>
                        <div style={{ padding: '15px', background: 'var(--neutral-light)', borderRadius: 'var(--border-radius)' }}>
                            <small style={{ color: 'var(--text-secondary)' }}>Total Games</small>
                            <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--secondary-color)', marginTop: '5px' }}>
                                {gameStats.totalGames}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Charts */}
            {StorageManager.getGameScores().length > 0 && (
                <div className="card">
                    <div className="card-title">📈 Game Performance Trend</div>
                    <div className="chart-container">
                        <canvas id="gamePerformanceChart" />
                    </div>
                </div>
            )}

            {StorageManager.getScreeningResults().length > 0 && (
                <div className="card">
                    <div className="card-title">🔍 Risk Level Distribution</div>
                    <div className="chart-container">
                        <canvas id="riskLevelChart" />
                    </div>
                </div>
            )}

            {StorageManager.getSessions().length > 0 && (
                <div className="card">
                    <div className="card-title">📅 Activity Timeline (Last 7 Days)</div>
                    <div className="chart-container">
                        <canvas id="activityChart" />
                    </div>
                </div>
            )}

            {/* Data Management */}
            <div className="card">
                <div className="card-title">⚙️ Data Management</div>
                <p style={{ marginBottom: '15px', color: 'var(--text-secondary)' }}>
                    Export your data for backup or analysis. You can import this data on another device if needed.
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button className="btn btn-primary" onClick={handleExportData}>
                        📥 Export Data as JSON
                    </button>
                    <button className="btn btn-warning" onClick={() => window.print()}>
                        📄 Print Dashboard
                    </button>
                    <button className="btn btn-danger" onClick={handleClearData}>
                        🗑️ Clear All Data
                    </button>
                </div>
            </div>

            {/* Information */}
            <div className="card">
                <div className="card-title">ℹ️ About Your Data</div>
                <ul style={{ color: 'var(--text-secondary)', lineHeight: '1.8', paddingLeft: '20px' }}>
                    <li>All your data is stored locally in your browser</li>
                    <li>No information is sent to external servers</li>
                    <li>Clearing browser data will erase all stored information</li>
                    <li>Data persists across sessions until manually cleared</li>
                    <li>Regular backups are recommended through export function</li>
                </ul>
            </div>
        </div>
    );
};
