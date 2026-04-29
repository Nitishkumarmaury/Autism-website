/**
 * Voice Manager - Web Speech API integration
 * Provides voice instructions and speech recognition capabilities
 */

const VoiceManager = {
    /**
     * Check if browser supports Web Speech API
     */
    isSupported: function() {
        const synth = window.speechSynthesis;
        const recog = window.SpeechRecognition || window.webkitSpeechRecognition;
        return !!(synth && recog);
    },

    /**
     * Speak text using Web Speech API
     */
    speak: function(text, options = {}) {
        return new Promise((resolve, reject) => {
            try {
                // Cancel any ongoing speech
                window.speechSynthesis.cancel();

                const utterance = new SpeechSynthesisUtterance(text);
                
                // Apply options
                utterance.rate = options.rate || 1.0;
                utterance.pitch = options.pitch || 1.0;
                utterance.volume = options.volume || 1.0;
                utterance.lang = options.lang || 'en-US';

                utterance.onend = () => resolve();
                utterance.onerror = (error) => reject(error);

                window.speechSynthesis.speak(utterance);
            } catch (error) {
                reject(error);
            }
        });
    },

    /**
     * Stop speaking
     */
    stop: function() {
        window.speechSynthesis.cancel();
    },

    /**
     * Get available voices
     */
    getAvailableVoices: function() {
        return window.speechSynthesis.getVoices();
    },

    /**
     * Provide voice instructions for game/screening
     */
    giveInstruction: function(instruction, options = {}) {
        if (!this.isSupported()) {
            console.warn('Speech synthesis not supported');
            return Promise.reject('Speech not supported');
        }

        return this.speak(instruction, {
            rate: options.rate || 0.9,
            pitch: options.pitch || 1.2,
            volume: options.volume || 1.0,
            ...options
        });
    },

    /**
     * Provide game-specific voice guidance
     */
    gameGuidance: {
        patternGame: {
            welcome: "Welcome to the Pattern Memory Game. Watch and remember the sequence of lights, then tap them in the same order.",
            start: "Get ready! Here comes the first pattern.",
            correct: "Great job! You got it right!",
            incorrect: "Oops! That wasn't quite right. Let's try again.",
            gameOver: "Game over! You did great. Your score is displayed on the screen.",
            levelUp: "Excellent! You've advanced to the next level. The pattern will be longer."
        },
        trackingGame: {
            welcome: "Welcome to the Object Tracking Game. Follow the moving object and tap it when you can.",
            start: "Get ready! The object is moving now.",
            hit: "Direct hit! Great tracking!",
            miss: "You missed this time. Keep your eyes on the target!",
            gameOver: "Time's up! Check your accuracy score."
        },
        reactionGame: {
            welcome: "Welcome to the Reaction Time Game. Tap as quickly as possible when the target appears.",
            waitForStimulus: "Get ready... a target will appear soon.",
            targetAppeared: "Now! Tap the target!",
            tooFast: "Too fast! Please wait for the target to appear.",
            perfect: "Excellent! That was a very fast reaction!",
            gameOver: "Game complete! Your average reaction time is displayed below."
        }
    },

    /**
     * Provide screening form guidance
     */
    formGuidance: {
        welcome: "Welcome to the Autism Spectrum Screening Assessment. We'll go through some questions about developmental behaviors and skills.",
        instruction: "Please answer each question honestly based on your observations. There are no right or wrong answers.",
        nextQuestion: "Let's move to the next question.",
        complete: "Thank you for completing the screening assessment. Your results are being processed.",
        readQuestion: function(questionText) {
            return `Question: ${questionText}`;
        }
    },

    /**
     * Provide motivation and encouragement
     */
    motivation: {
        positive: [
            "Excellent work!",
            "You're doing great!",
            "Keep going!",
            "Fantastic effort!",
            "Nice job!",
            "You've got this!",
            "Well done!",
            "Impressive!"
        ],
        encouraging: [
            "Try again, you can do it!",
            "Don't give up!",
            "Keep practicing!",
            "You're getting better!",
            "Great attempt!",
            "Almost there!",
            "Nice try!",
            "Keep learning!"
        ],
        getRandom: function(type = 'positive') {
            const messages = this[type] || this.positive;
            return messages[Math.floor(Math.random() * messages.length)];
        }
    },

    /**
     * Read result summary
     */
    readResultsSummary: function(riskLevel, score) {
        const summaries = {
            low: `Your screening score indicates low risk for autism spectrum characteristics. Continue with regular developmental monitoring.`,
            medium: `Your screening score indicates medium risk. A consultation with a developmental specialist is recommended.`,
            high: `Your screening score indicates high risk. Professional evaluation is strongly recommended. Please consult with a qualified healthcare provider.`
        };

        const message = summaries[riskLevel] || `Your score is ${score}. Please review the detailed results.`;
        return this.speak(message, { rate: 0.8, pitch: 1.0 });
    },

    /**
     * Initialize speech synthesis (often needed for first interaction)
     */
    initialize: function() {
        return new Promise((resolve, reject) => {
            if (!this.isSupported()) {
                reject('Speech synthesis not supported');
                return;
            }

            // Trigger voices loading
            window.speechSynthesis.onvoiceschanged = () => {
                resolve(window.speechSynthesis.getVoices());
            };

            // Sometimes voices are already loaded
            const voices = window.speechSynthesis.getVoices();
            if (voices.length > 0) {
                resolve(voices);
            }
        });
    }
};

// Initialize voice manager when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        VoiceManager.initialize().catch(err => console.log('Voice not available:', err));
    });
} else {
    VoiceManager.initialize().catch(err => console.log('Voice not available:', err));
}
