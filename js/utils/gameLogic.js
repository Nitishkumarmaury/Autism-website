/**
 * Game Logic - Core game mechanics and scoring system
 * Implements different game types and behavioral tracking
 */

const GameLogic = {
    /**
     * Pattern Matching Game
     * User must remember and tap a sequence of increasing complexity
     */
    PatternGame: {
        generatePattern: function(difficulty) {
            const length = 3 + difficulty;
            const pattern = [];
            for (let i = 0; i < length; i++) {
                pattern.push(Math.floor(Math.random() * 9));
            }
            return pattern;
        },

        calculateScore: function(patternLength, timeSpent, mistakeCount) {
            // Base score increases with pattern length
            let baseScore = patternLength * 50;
            
            // Time bonus (faster = more points)
            const timeBonus = Math.max(0, 100 - Math.floor(timeSpent / 100));
            
            // Accuracy penalty
            const accuracyPenalty = mistakeCount * 20;
            
            return Math.max(0, baseScore + timeBonus - accuracyPenalty);
        },

        calculateFocus: function(mistakes, totalAttempts) {
            // Focus score based on accuracy
            if (totalAttempts === 0) return 50;
            const accuracy = ((totalAttempts - mistakes) / totalAttempts) * 100;
            return Math.round(accuracy);
        },

        calculateEngagement: function(timeSpent, roundsCompleted) {
            // Engagement based on time spent and completion
            const timeMinutes = timeSpent / 60000;
            if (timeMinutes === 0) return 50;
            
            const engagement = Math.min(100, (roundsCompleted * 20) + Math.min(50, timeMinutes * 5));
            return Math.round(engagement);
        }
    },

    /**
     * Object Tracking Game
     * User must track and tap a moving object
     */
    TrackingGame: {
        generateTrajectory: function(difficulty) {
            // Higher difficulty = faster movement, more obstacles
            const baseSpeed = 2 + (difficulty * 0.5);
            const numObstacles = difficulty;
            const duration = 5000 - (difficulty * 500); // milliseconds

            return {
                speed: baseSpeed,
                obstacles: numObstacles,
                duration: Math.max(2000, duration)
            };
        },

        calculateHitAccuracy: function(totalHits, idealHits) {
            if (idealHits === 0) return 0;
            return Math.round((totalHits / idealHits) * 100);
        },

        calculateReactionTime: function(reactionTimes) {
            if (reactionTimes.length === 0) return 0;
            const averageReaction = reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length;
            return Math.round(averageReaction);
        },

        calculateScore: function(hits, accuracy, reactionTime, timeSpent) {
            // Hits contribute to base score
            let baseScore = hits * 20;
            
            // Accuracy bonus
            const accuracyBonus = Math.round(accuracy * 0.5);
            
            // Reaction time bonus (faster = higher score, but diminishing returns)
            const reactionBonus = Math.max(0, 100 - Math.round(reactionTime / 10));
            
            return Math.max(0, baseScore + accuracyBonus + reactionBonus);
        }
    },

    /**
     * Reaction Time Game
     * User must tap as quickly as possible when stimulus appears
     */
    ReactionGame: {
        generateStimulus: function(difficulty) {
            // Random delay between 1-5 seconds (varies by difficulty)
            const minDelay = 1000;
            const maxDelay = 5000 - (difficulty * 500);
            return Math.random() * (maxDelay - minDelay) + minDelay;
        },

        calculateReactionScore: function(reactionTimes, difficulty) {
            if (reactionTimes.length === 0) return 0;

            const average = reactionTimes.reduce((a, b) => a + b) / reactionTimes.length;
            const standardDeviation = Math.sqrt(
                reactionTimes.reduce((sq, n) => sq + Math.pow(n - average, 2), 0) / reactionTimes.length
            );

            // Score based on average (lower = better) and consistency (lower SD = better)
            const reactionScore = Math.max(0, 100 - (average / 10));
            const consistencyScore = Math.max(0, 100 - (standardDeviation / 5));

            return Math.round((reactionScore + consistencyScore) / 2);
        },

        calculateConsistency: function(reactionTimes) {
            if (reactionTimes.length < 2) return 100;

            const average = reactionTimes.reduce((a, b) => a + b) / reactionTimes.length;
            const variance = reactionTimes.reduce((sum, time) => sum + Math.pow(time - average, 2), 0) / reactionTimes.length;
            const standardDeviation = Math.sqrt(variance);

            // High consistency = low standard deviation
            return Math.max(0, Math.round(100 - (standardDeviation / 2)));
        }
    },

    /**
     * Calculate overall game performance metrics
     */
    calculatePerformanceMetrics: function(gameResults) {
        if (gameResults.length === 0) {
            return {
                averageScore: 0,
                averageFocus: 50,
                averageEngagement: 50,
                averageReaction: 0,
                trend: 'stable',
                totalPlayTime: 0
            };
        }

        const averageScore = Math.round(
            gameResults.reduce((sum, g) => sum + (g.score || 0), 0) / gameResults.length
        );

        const averageFocus = Math.round(
            gameResults.reduce((sum, g) => sum + (g.focusScore || 50), 0) / gameResults.length
        );

        const averageEngagement = Math.round(
            gameResults.reduce((sum, g) => sum + (g.engagementScore || 50), 0) / gameResults.length
        );

        const averageReaction = Math.round(
            gameResults.reduce((sum, g) => sum + (g.reactionTime || 0), 0) / gameResults.length
        );

        const totalPlayTime = gameResults.reduce((sum, g) => sum + (g.timeSpent || 0), 0);

        // Calculate trend (improving, declining, or stable)
        let trend = 'stable';
        if (gameResults.length > 1) {
            const recent = gameResults.slice(-5);
            const older = gameResults.slice(0, Math.min(5, gameResults.length - 5));
            if (older.length > 0) {
                const recentAvg = recent.reduce((sum, g) => sum + (g.score || 0), 0) / recent.length;
                const olderAvg = older.reduce((sum, g) => sum + (g.score || 0), 0) / older.length;
                trend = recentAvg > olderAvg ? 'improving' : recentAvg < olderAvg ? 'declining' : 'stable';
            }
        }

        return {
            averageScore,
            averageFocus,
            averageEngagement,
            averageReaction,
            trend,
            totalPlayTime,
            sessionCount: gameResults.length
        };
    },

    /**
     * Generate game report with behavioral insights
     */
    generateGameReport: function(gameResults) {
        const metrics = this.calculatePerformanceMetrics(gameResults);

        return {
            metrics,
            insights: this.generateInsights(metrics),
            recommendations: this.generateRecommendations(metrics)
        };
    },

    /**
     * Generate insights based on performance
     */
    generateInsights: function(metrics) {
        const insights = [];

        if (metrics.averageFocus > 80) {
            insights.push({
                type: 'positive',
                message: 'Excellent focus and attention demonstrated during games.',
                emoji: '✨'
            });
        } else if (metrics.averageFocus < 50) {
            insights.push({
                type: 'attention',
                message: 'Focus levels need improvement. Consider shorter, focused game sessions.',
                emoji: '👁️'
            });
        }

        if (metrics.averageReaction < 300) {
            insights.push({
                type: 'positive',
                message: 'Quick reaction times indicate good responsiveness.',
                emoji: '⚡'
            });
        }

        if (metrics.trend === 'improving') {
            insights.push({
                type: 'positive',
                message: 'Performance is improving over time!',
                emoji: '📈'
            });
        } else if (metrics.trend === 'declining') {
            insights.push({
                type: 'caution',
                message: 'Performance has been declining. Consider taking breaks.',
                emoji: '📉'
            });
        }

        if (metrics.averageEngagement > 75) {
            insights.push({
                type: 'positive',
                message: 'High engagement level showing good interaction with games.',
                emoji: '🎮'
            });
        }

        return insights;
    },

    /**
     * Generate recommendations based on performance
     */
    generateRecommendations: function(metrics) {
        const recommendations = [];

        if (metrics.averageFocus < 60) {
            recommendations.push('Try playing games during times when you feel most alert');
            recommendations.push('Take short breaks between games to maintain focus');
        }

        if (metrics.averageReaction > 500) {
            recommendations.push('Practice reaction time games regularly to improve response speed');
        }

        if (metrics.sessionCount < 5) {
            recommendations.push('Play more games to build comprehensive behavioral data');
        }

        if (metrics.averageEngagement < 50) {
            recommendations.push('Try different game types to find what engages you most');
        }

        recommendations.push('Practice regularly for better results and progress tracking');

        return recommendations;
    }
};
