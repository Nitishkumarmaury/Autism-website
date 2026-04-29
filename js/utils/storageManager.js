/**
 * Storage Manager - Handles localStorage operations for persistence
 * Manages session data, screening results, game scores, and user profiles
 */

const StorageManager = {
    /**
     * Initialize storage with default values if not present
     */
    initialize: function() {
        if (!localStorage.getItem('asd_app_initialized')) {
            localStorage.setItem('asd_sessions', JSON.stringify([]));
            localStorage.setItem('asd_screening_results', JSON.stringify([]));
            localStorage.setItem('asd_game_scores', JSON.stringify([]));
            localStorage.setItem('asd_user_profile', JSON.stringify({
                createdAt: new Date().toISOString(),
                totalSessions: 0,
                lastSession: null
            }));
            localStorage.setItem('asd_app_initialized', 'true');
        }
    },

    /**
     * Save current session data
     */
    saveSession: function(sessionData) {
        try {
            const sessions = JSON.parse(localStorage.getItem('asd_sessions') || '[]');
            const newSession = {
                id: 'session_' + Date.now(),
                timestamp: new Date().toISOString(),
                ...sessionData
            };
            sessions.push(newSession);
            localStorage.setItem('asd_sessions', JSON.stringify(sessions));
            this.updateUserProfile();
            return newSession;
        } catch (error) {
            console.error('Error saving session:', error);
            return null;
        }
    },

    /**
     * Get all sessions
     */
    getSessions: function() {
        try {
            return JSON.parse(localStorage.getItem('asd_sessions') || '[]');
        } catch (error) {
            console.error('Error retrieving sessions:', error);
            return [];
        }
    },

    /**
     * Save screening results
     */
    saveScreeningResult: function(resultData) {
        try {
            const results = JSON.parse(localStorage.getItem('asd_screening_results') || '[]');
            const newResult = {
                id: 'result_' + Date.now(),
                timestamp: new Date().toISOString(),
                ...resultData
            };
            results.push(newResult);
            localStorage.setItem('asd_screening_results', JSON.stringify(results));
            this.updateUserProfile();
            return newResult;
        } catch (error) {
            console.error('Error saving screening result:', error);
            return null;
        }
    },

    /**
     * Get all screening results
     */
    getScreeningResults: function() {
        try {
            return JSON.parse(localStorage.getItem('asd_screening_results') || '[]');
        } catch (error) {
            console.error('Error retrieving screening results:', error);
            return [];
        }
    },

    /**
     * Get latest screening result
     */
    getLatestScreeningResult: function() {
        const results = this.getScreeningResults();
        return results.length > 0 ? results[results.length - 1] : null;
    },

    /**
     * Save game score
     */
    saveGameScore: function(gameData) {
        try {
            const scores = JSON.parse(localStorage.getItem('asd_game_scores') || '[]');
            const newScore = {
                id: 'game_' + Date.now(),
                timestamp: new Date().toISOString(),
                ...gameData
            };
            scores.push(newScore);
            localStorage.setItem('asd_game_scores', JSON.stringify(scores));
            return newScore;
        } catch (error) {
            console.error('Error saving game score:', error);
            return null;
        }
    },

    /**
     * Get all game scores
     */
    getGameScores: function() {
        try {
            return JSON.parse(localStorage.getItem('asd_game_scores') || '[]');
        } catch (error) {
            console.error('Error retrieving game scores:', error);
            return [];
        }
    },

    /**
     * Get game statistics
     */
    getGameStatistics: function() {
        const scores = this.getGameScores();
        if (scores.length === 0) {
            return { averageScore: 0, totalGames: 0, bestScore: 0, averageTime: 0 };
        }

        const totalScore = scores.reduce((sum, game) => sum + (game.score || 0), 0);
        const averageScore = Math.round(totalScore / scores.length);
        const bestScore = Math.max(...scores.map(g => g.score || 0));
        const averageTime = scores.reduce((sum, game) => sum + (game.timeSpent || 0), 0) / scores.length;

        return {
            averageScore,
            totalGames: scores.length,
            bestScore,
            averageTime: Math.round(averageTime)
        };
    },

    /**
     * Get user profile
     */
    getUserProfile: function() {
        try {
            return JSON.parse(localStorage.getItem('asd_user_profile') || '{}');
        } catch (error) {
            console.error('Error retrieving user profile:', error);
            return {};
        }
    },

    /**
     * Update user profile
     */
    updateUserProfile: function() {
        try {
            const profile = this.getUserProfile();
            profile.totalSessions = this.getSessions().length;
            profile.lastSession = new Date().toISOString();
            profile.totalScreenings = this.getScreeningResults().length;
            profile.totalGames = this.getGameScores().length;
            localStorage.setItem('asd_user_profile', JSON.stringify(profile));
        } catch (error) {
            console.error('Error updating user profile:', error);
        }
    },

    /**
     * Clear all data (use with caution)
     */
    clearAllData: function() {
        if (confirm('Are you sure you want to delete all stored data? This action cannot be undone.')) {
            localStorage.removeItem('asd_sessions');
            localStorage.removeItem('asd_screening_results');
            localStorage.removeItem('asd_game_scores');
            localStorage.removeItem('asd_user_profile');
            localStorage.removeItem('asd_app_initialized');
            this.initialize();
            return true;
        }
        return false;
    },

    /**
     * Export all data as JSON
     */
    exportData: function() {
        return {
            sessions: this.getSessions(),
            screeningResults: this.getScreeningResults(),
            gameScores: this.getGameScores(),
            userProfile: this.getUserProfile(),
            exportDate: new Date().toISOString()
        };
    },

    /**
     * Get summary statistics
     */
    getSummaryStatistics: function() {
        const sessions = this.getSessions();
        const results = this.getScreeningResults();
        const games = this.getGameScores();
        const profile = this.getUserProfile();

        return {
            totalSessions: sessions.length,
            totalScreenings: results.length,
            totalGames: games.length,
            lastActivityDate: profile.lastSession,
            memberSinceDate: profile.createdAt,
            averageSessionsPerWeek: this.calculateAveragePerWeek(sessions),
            riskAssessment: this.calculateOverallRisk(results)
        };
    },

    /**
     * Calculate average activity per week
     */
    calculateAveragePerWeek: function(sessions) {
        if (sessions.length === 0) return 0;

        const now = new Date();
        const oldestSession = new Date(sessions[0].timestamp);
        const weeksDifference = (now - oldestSession) / (1000 * 60 * 60 * 24 * 7);

        if (weeksDifference === 0) return sessions.length;
        return Math.round((sessions.length / weeksDifference) * 10) / 10;
    },

    /**
     * Calculate overall risk based on latest screening
     */
    calculateOverallRisk: function(results) {
        if (results.length === 0) return 'No assessment';
        const latest = results[results.length - 1];
        return latest.riskLevel || 'No assessment';
    }
};

// Initialize storage on load
StorageManager.initialize();
