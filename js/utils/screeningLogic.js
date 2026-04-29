/**
 * Screening Logic - Autism Spectrum Disorder Assessment
 * Based on behavioral and communication observations
 * Note: This is for educational/screening purposes only, not diagnostic
 */

const ScreeningLogic = {
    /**
     * Define screening categories and questions
     */
    SCREENING_CATEGORIES: {
        social_communication: {
            name: 'Social Communication',
            weight: 0.35,
            description: 'Interaction patterns and communication skills'
        },
        behavioral_patterns: {
            name: 'Behavioral Patterns',
            weight: 0.30,
            description: 'Repetitive behaviors and preferences'
        },
        motor_skills: {
            name: 'Motor Skills',
            weight: 0.20,
            description: 'Fine and gross motor development'
        },
        sensory_processing: {
            name: 'Sensory Processing',
            weight: 0.15,
            description: 'Sensory sensitivities and reactions'
        }
    },

    /**
     * Define screening questions with scoring
     */
    SCREENING_QUESTIONS: [
        // Social Communication (7 questions)
        {
            id: 'sc_1',
            category: 'social_communication',
            question: 'Does the child maintain eye contact during conversations?',
            reverse: true,
            options: [
                { label: 'Always', value: 0 },
                { label: 'Often', value: 1 },
                { label: 'Sometimes', value: 2 },
                { label: 'Rarely', value: 3 }
            ]
        },
        {
            id: 'sc_2',
            category: 'social_communication',
            question: 'Does the child respond to their name when called?',
            reverse: true,
            options: [
                { label: 'Always', value: 0 },
                { label: 'Often', value: 1 },
                { label: 'Sometimes', value: 2 },
                { label: 'Never', value: 3 }
            ]
        },
        {
            id: 'sc_3',
            category: 'social_communication',
            question: 'Does the child initiate conversations or social interactions?',
            reverse: true,
            options: [
                { label: 'Very often', value: 0 },
                { label: 'Often', value: 1 },
                { label: 'Sometimes', value: 2 },
                { label: 'Rarely/Never', value: 3 }
            ]
        },
        {
            id: 'sc_4',
            category: 'social_communication',
            question: 'Does the child understand and use gestures (pointing, waving)?',
            reverse: true,
            options: [
                { label: 'Yes, fully', value: 0 },
                { label: 'Mostly', value: 1 },
                { label: 'Partially', value: 2 },
                { label: 'Not at all', value: 3 }
            ]
        },
        {
            id: 'sc_5',
            category: 'social_communication',
            question: 'Does the child have difficulty with social turn-taking or sharing?',
            reverse: false,
            options: [
                { label: 'No difficulty', value: 0 },
                { label: 'Mild difficulty', value: 1 },
                { label: 'Moderate difficulty', value: 2 },
                { label: 'Severe difficulty', value: 3 }
            ]
        },
        {
            id: 'sc_6',
            category: 'social_communication',
            question: 'Does the child use language in unusual ways (echolalia, literal understanding)?',
            reverse: false,
            options: [
                { label: 'Never', value: 0 },
                { label: 'Sometimes', value: 1 },
                { label: 'Often', value: 2 },
                { label: 'Very often', value: 3 }
            ]
        },
        {
            id: 'sc_7',
            category: 'social_communication',
            question: 'Does the child appear unaware of others\' emotions or feelings?',
            reverse: false,
            options: [
                { label: 'Not at all', value: 0 },
                { label: 'Somewhat', value: 1 },
                { label: 'Often', value: 2 },
                { label: 'Very often', value: 3 }
            ]
        },

        // Behavioral Patterns (6 questions)
        {
            id: 'bp_1',
            category: 'behavioral_patterns',
            question: 'Does the child engage in repetitive behaviors (hand flapping, spinning)?',
            reverse: false,
            options: [
                { label: 'Never', value: 0 },
                { label: 'Occasionally', value: 1 },
                { label: 'Frequently', value: 2 },
                { label: 'Very frequently', value: 3 }
            ]
        },
        {
            id: 'bp_2',
            category: 'behavioral_patterns',
            question: 'Does the child have intense, focused interests?',
            reverse: false,
            options: [
                { label: 'No', value: 0 },
                { label: 'Mild interest', value: 1 },
                { label: 'Significant interest', value: 2 },
                { label: 'Obsessive interest', value: 3 }
            ]
        },
        {
            id: 'bp_3',
            category: 'behavioral_patterns',
            question: 'Does the child become upset with changes in routine?',
            reverse: false,
            options: [
                { label: 'No', value: 0 },
                { label: 'Occasionally', value: 1 },
                { label: 'Often', value: 2 },
                { label: 'Very often', value: 3 }
            ]
        },
        {
            id: 'bp_4',
            category: 'behavioral_patterns',
            question: 'Does the child engage in imaginative play or pretend play?',
            reverse: true,
            options: [
                { label: 'Frequently', value: 0 },
                { label: 'Sometimes', value: 1 },
                { label: 'Rarely', value: 2 },
                { label: 'Never', value: 3 }
            ]
        },
        {
            id: 'bp_5',
            category: 'behavioral_patterns',
            question: 'Does the child prefer solitary activities over playing with peers?',
            reverse: false,
            options: [
                { label: 'No preference', value: 0 },
                { label: 'Slight preference for solitude', value: 1 },
                { label: 'Clear preference for solitude', value: 2 },
                { label: 'Strong preference for solitude', value: 3 }
            ]
        },
        {
            id: 'bp_6',
            category: 'behavioral_patterns',
            question: 'Does the child line up toys or objects rather than play with them creatively?',
            reverse: false,
            options: [
                { label: 'Never', value: 0 },
                { label: 'Sometimes', value: 1 },
                { label: 'Often', value: 2 },
                { label: 'Very often', value: 3 }
            ]
        },

        // Motor Skills (5 questions)
        {
            id: 'ms_1',
            category: 'motor_skills',
            question: 'Is the child\'s balance and coordination typical for their age?',
            reverse: true,
            options: [
                { label: 'Yes', value: 0 },
                { label: 'Mostly', value: 1 },
                { label: 'Below average', value: 2 },
                { label: 'Significantly delayed', value: 3 }
            ]
        },
        {
            id: 'ms_2',
            category: 'motor_skills',
            question: 'Does the child have difficulties with fine motor skills (writing, buttons)?',
            reverse: false,
            options: [
                { label: 'No difficulty', value: 0 },
                { label: 'Mild difficulty', value: 1 },
                { label: 'Moderate difficulty', value: 2 },
                { label: 'Severe difficulty', value: 3 }
            ]
        },
        {
            id: 'ms_3',
            category: 'motor_skills',
            question: 'Does the child have unusual movement patterns (tiptoeing, rigidity)?',
            reverse: false,
            options: [
                { label: 'Never', value: 0 },
                { label: 'Occasionally', value: 1 },
                { label: 'Frequently', value: 2 },
                { label: 'Very frequently', value: 3 }
            ]
        },
        {
            id: 'ms_4',
            category: 'motor_skills',
            question: 'Can the child perform age-appropriate physical activities?',
            reverse: true,
            options: [
                { label: 'Yes, easily', value: 0 },
                { label: 'Yes, with effort', value: 1 },
                { label: 'With difficulty', value: 2 },
                { label: 'Cannot perform', value: 3 }
            ]
        },
        {
            id: 'ms_5',
            category: 'motor_skills',
            question: 'Does the child have difficulty with bilateral coordination (using both sides)?',
            reverse: false,
            options: [
                { label: 'No difficulty', value: 0 },
                { label: 'Mild difficulty', value: 1 },
                { label: 'Moderate difficulty', value: 2 },
                { label: 'Severe difficulty', value: 3 }
            ]
        },

        // Sensory Processing (4 questions)
        {
            id: 'sp_1',
            category: 'sensory_processing',
            question: 'Does the child have unusual reactions to sounds (covering ears, distress)?',
            reverse: false,
            options: [
                { label: 'No', value: 0 },
                { label: 'Occasionally', value: 1 },
                { label: 'Often', value: 2 },
                { label: 'Very often', value: 3 }
            ]
        },
        {
            id: 'sp_2',
            category: 'sensory_processing',
            question: 'Does the child avoid or seek physical touch/hugs?',
            reverse: false,
            options: [
                { label: 'Normal response', value: 0 },
                { label: 'Occasionally unusual', value: 1 },
                { label: 'Often unusual', value: 2 },
                { label: 'Always unusual', value: 3 }
            ]
        },
        {
            id: 'sp_3',
            category: 'sensory_processing',
            question: 'Does the child have strong preferences or aversions to certain foods/textures?',
            reverse: false,
            options: [
                { label: 'No unusual preferences', value: 0 },
                { label: 'Some preferences', value: 1 },
                { label: 'Strong preferences', value: 2 },
                { label: 'Very restrictive preferences', value: 3 }
            ]
        },
        {
            id: 'sp_4',
            category: 'sensory_processing',
            question: 'Does the child appear sensitive to bright lights or visual patterns?',
            reverse: false,
            options: [
                { label: 'No', value: 0 },
                { label: 'Occasionally', value: 1 },
                { label: 'Often', value: 2 },
                { label: 'Very often', value: 3 }
            ]
        }
    ],

    /**
     * Calculate screening score
     */
    calculateScore: function(answers) {
        let categoryScores = {};
        let totalScore = 0;
        let maxScore = 0;

        // Initialize category scores
        for (let category in this.SCREENING_CATEGORIES) {
            categoryScores[category] = { score: 0, total: 0, count: 0 };
        }

        // Calculate scores for each question
        this.SCREENING_QUESTIONS.forEach(question => {
            const answer = answers[question.id];
            if (answer !== undefined) {
                const categoryData = categoryScores[question.category];
                categoryData.count++;

                // Find the option value
                let questionScore = 0;
                question.options.forEach(option => {
                    if (option.label === answer) {
                        questionScore = option.value;
                    }
                });

                categoryData.score += questionScore;
                categoryData.total += 3; // Max score per question
            }
        });

        // Calculate total score
        for (let category in categoryScores) {
            totalScore += categoryScores[category].score;
            maxScore += categoryScores[category].total;
        }

        return {
            totalScore,
            maxScore,
            percentage: Math.round((totalScore / maxScore) * 100),
            categoryScores,
            timestamp: new Date().toISOString()
        };
    },

    /**
     * Determine risk level based on score
     */
    determineRiskLevel: function(scorePercentage) {
        if (scorePercentage < 25) {
            return {
                level: 'low',
                label: 'Low Risk',
                description: 'Minimal indicators of autism spectrum characteristics.',
                recommendations: [
                    'Continue regular developmental monitoring',
                    'Maintain healthy habits and interactions',
                    'Engage in diverse activities and social opportunities'
                ]
            };
        } else if (scorePercentage < 50) {
            return {
                level: 'medium',
                label: 'Medium Risk',
                description: 'Some behavioral indicators present. Professional evaluation recommended.',
                recommendations: [
                    'Schedule consultation with pediatrician or developmental specialist',
                    'Monitor developmental milestones',
                    'Document specific behaviors and concerns',
                    'Engage in targeted interventions if recommended'
                ]
            };
        } else {
            return {
                level: 'high',
                label: 'High Risk',
                description: 'Significant indicators present. Professional evaluation strongly recommended.',
                recommendations: [
                    'Seek immediate professional evaluation from qualified diagnostician',
                    'Consider early intervention services',
                    'Consult with developmental pediatrician or psychologist',
                    'Explore support services and resources',
                    'Connect with support groups and communities'
                ]
            };
        }
    },

    /**
     * Generate comprehensive screening report
     */
    generateReport: function(answers, caregiverInfo) {
        const scores = this.calculateScore(answers);
        const riskAssessment = this.determineRiskLevel(scores.percentage);

        // Calculate category-specific insights
        const categoryInsights = this.generateCategoryInsights(scores.categoryScores);

        return {
            reportDate: new Date().toISOString(),
            caregiverInfo: {
                relationship: caregiverInfo?.relationship || 'Caregiver',
                childAge: caregiverInfo?.childAge || 'Unknown'
            },
            scores,
            riskAssessment,
            categoryInsights,
            summary: this.generateSummary(scores, riskAssessment),
            disclaimer: 'This is an educational screening tool for early identification purposes only. ' +
                        'It is NOT a diagnostic instrument. Professional evaluation is necessary for diagnosis.',
            nextSteps: riskAssessment.recommendations
        };
    },

    /**
     * Generate insights for each category
     */
    generateCategoryInsights: function(categoryScores) {
        const insights = {};

        for (let category in categoryScores) {
            const data = categoryScores[category];
            if (data.count === 0) continue;

            const percentage = Math.round((data.score / data.total) * 100);
            const categoryName = this.SCREENING_CATEGORIES[category].name;

            insights[category] = {
                name: categoryName,
                percentage,
                level: percentage < 25 ? 'Low' : percentage < 50 ? 'Medium' : 'High',
                message: this.getCategoryMessage(category, percentage)
            };
        }

        return insights;
    },

    /**
     * Get specific message for category
     */
    getCategoryMessage: function(category, percentage) {
        const messages = {
            social_communication: {
                Low: 'Strong social communication skills observed.',
                Medium: 'Some difficulties in social communication identified.',
                High: 'Significant challenges in social communication present.'
            },
            behavioral_patterns: {
                Low: 'Typical behavioral patterns noted.',
                Medium: 'Some repetitive or unusual behavioral patterns observed.',
                High: 'Significant repetitive behaviors or preference for routine changes.'
            },
            motor_skills: {
                Low: 'Motor skills appear age-appropriate.',
                Medium: 'Some motor skill difficulties noted.',
                High: 'Significant motor skill delays observed.'
            },
            sensory_processing: {
                Low: 'Typical sensory responses.',
                Medium: 'Some sensory sensitivities noted.',
                High: 'Significant sensory sensitivities present.'
            }
        };

        const level = percentage < 25 ? 'Low' : percentage < 50 ? 'Medium' : 'High';
        return messages[category]?.[level] || 'Assessment complete.';
    },

    /**
     * Generate executive summary
     */
    generateSummary: function(scores, riskAssessment) {
        return `This screening assessment evaluated ${Object.keys(scores.categoryScores).length} domains of ` +
               `development and behavior. The overall score of ${scores.percentage}% indicates a ${riskAssessment.level} ` +
               `risk level for autism spectrum characteristics. ${riskAssessment.description}`;
    }
};
