/**
 * Main Application Component
 * Autism Spectrum Disorder Early Screening & Support Platform
 */

const App = () => {
    const [currentTab, setCurrentTab] = React.useState('dashboard');

    const renderContent = () => {
        switch (currentTab) {
            case 'dashboard':
                return <Dashboard />;
            case 'camera':
                return <CameraModule />;
            case 'game':
                return <GameModule />;
            case 'screening':
                return <ScreeningForm />;
            case 'resources':
                return <Resources />;
            case 'about':
                return <AboutTab />;
            default:
                return <Dashboard />;
        }
    };

    return (
        <div className="app-container">
            <Navigation currentTab={currentTab} onTabChange={setCurrentTab} />
            
            <div className="main-content">
                {/* Header */}
                <header className="header">
                    <h1>
                        🧠 ASD Early Screening & Support
                    </h1>
                    <div className="header-controls">
                        <small style={{ color: 'var(--text-secondary)' }}>
                            Educational Platform | For Screening Purposes Only
                        </small>
                    </div>
                </header>

                {/* Main Content Area */}
                <main className="content-wrapper">
                    {renderContent()}
                </main>

                {/* Footer */}
                <footer style={{
                    padding: '20px 30px',
                    borderTop: '1px solid var(--neutral-medium)',
                    background: 'white',
                    textAlign: 'center',
                    fontSize: '12px',
                    color: 'var(--text-secondary)'
                }}>
                    <p style={{ margin: '0 0 8px 0' }}>
                        © 2024 ASD Screening Platform | Educational Tool for Early Identification
                    </p>
                    <p style={{ margin: 0 }}>
                        <strong>Disclaimer:</strong> This platform is for educational and screening purposes only. 
                        It is not a diagnostic tool. Always consult with qualified healthcare professionals for diagnosis and treatment.
                    </p>
                </footer>
            </div>
        </div>
    );
};

/**
 * About Tab Component
 */
const AboutTab = () => {
    return (
        <div>
            <div className="section-title">
                ℹ️ About This Platform
            </div>

            <div className="card">
                <div className="card-title">🎯 Platform Overview</div>
                <p style={{ marginBottom: '15px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                    This Autism Spectrum Disorder (ASD) Early Screening & Support Platform is an educational web application 
                    designed to help families, educators, and healthcare professionals in identifying potential early signs of autism 
                    and supporting developmental assessment. The platform combines interactive modules, behavioral tracking, and 
                    educational resources to provide a comprehensive screening experience.
                </p>
            </div>

            <div className="dashboard-grid">
                <div className="card">
                    <div className="card-title">📊 Dashboard</div>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '15px' }}>
                        View your comprehensive screening history, game performance analytics, and behavioral trends. 
                        Export and backup your data anytime.
                    </p>
                    <div style={{ background: 'var(--neutral-light)', padding: '10px', borderRadius: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                        Track progress over time
                    </div>
                </div>

                <div className="card">
                    <div className="card-title">🎥 Camera Module</div>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '15px' }}>
                        Uses simulated AI to track eye contact, focus levels, and attention patterns through your webcam. 
                        Provides real-time behavioral feedback.
                    </p>
                    <div style={{ background: 'var(--neutral-light)', padding: '10px', borderRadius: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                        Simulated behavioral tracking
                    </div>
                </div>

                <div className="card">
                    <div className="card-title">🎮 Interactive Games</div>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '15px' }}>
                        Play cognitive games that test reaction time, pattern recognition, and focus. 
                        Games track and score performance automatically.
                    </p>
                    <div style={{ background: 'var(--neutral-light)', padding: '10px', borderRadius: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                        Pattern, tracking, and reaction games
                    </div>
                </div>

                <div className="card">
                    <div className="card-title">📋 Assessment Form</div>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '15px' }}>
                        Comprehensive screening questionnaire covering social communication, behavioral patterns, 
                        motor skills, and sensory processing.
                    </p>
                    <div style={{ background: 'var(--neutral-light)', padding: '10px', borderRadius: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                        22-item structured questionnaire
                    </div>
                </div>

                <div className="card">
                    <div className="card-title">📚 Resources</div>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '15px' }}>
                        Access educational materials about autism, support strategies, developmental milestones, 
                        and links to professional resources.
                    </p>
                    <div style={{ background: 'var(--neutral-light)', padding: '10px', borderRadius: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                        Comprehensive learning center
                    </div>
                </div>
            </div>

            <div className="card">
                <div className="card-title">🎯 Key Features</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                    {[
                        { title: 'Frontend-Only', desc: 'No backend required. All data stored locally in your browser.' },
                        { title: 'Privacy-Focused', desc: 'Your information never leaves your device. Complete privacy guaranteed.' },
                        { title: 'Responsive Design', desc: 'Works on desktop, tablet, and mobile devices.' },
                        { title: 'Voice Guidance', desc: 'Optional voice instructions using Web Speech API.' },
                        { title: 'Data Export', desc: 'Download all your data as JSON for backup or analysis.' },
                        { title: 'Interactive Modules', desc: 'Engaging games and tracking tools for behavioral assessment.' },
                        { title: 'Educational Content', desc: 'Comprehensive resources about autism and support strategies.' },
                        { title: 'Progress Tracking', desc: 'Monitor improvements and trends over multiple sessions.' }
                    ].map((feature, idx) => (
                        <div key={idx} style={{
                            padding: '15px',
                            background: 'var(--neutral-light)',
                            borderRadius: 'var(--border-radius)',
                            borderLeft: '4px solid var(--primary-color)'
                        }}>
                            <strong style={{ color: 'var(--primary-color)', display: 'block', marginBottom: '5px' }}>
                                {feature.title}
                            </strong>
                            <small style={{ color: 'var(--text-secondary)' }}>
                                {feature.desc}
                            </small>
                        </div>
                    ))}
                </div>
            </div>

            <div className="card">
                <div className="card-title">⚠️ Important Disclaimer</div>
                <div style={{ background: '#ffebee', padding: '20px', borderRadius: 'var(--border-radius)', borderLeft: '4px solid var(--danger-color)' }}>
                    <p style={{ margin: '0 0 15px 0', color: 'var(--danger-color)', fontWeight: 'bold' }}>
                        This platform is for EDUCATIONAL AND SCREENING PURPOSES ONLY
                    </p>
                    <ul style={{ color: 'var(--text-secondary)', lineHeight: '1.8', paddingLeft: '20px', margin: 0 }}>
                        <li>This is NOT a diagnostic tool. It cannot provide a formal autism diagnosis.</li>
                        <li>Behavioral simulations and AI features are approximations for educational purposes.</li>
                        <li>Any concerns about development should be evaluated by qualified healthcare professionals.</li>
                        <li>Early identification should be followed by formal professional assessment.</li>
                        <li>Results should be discussed with pediatricians, psychologists, or developmental specialists.</li>
                        <li>All data is stored locally; please back up important information regularly.</li>
                        <li>Use this tool as a supplementary resource, not a replacement for professional care.</li>
                    </ul>
                </div>
            </div>

            <div className="card">
                <div className="card-title">👥 Who Should Use This Platform?</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                    <div style={{ padding: '15px', background: 'var(--neutral-light)', borderRadius: 'var(--border-radius)' }}>
                        <strong style={{ display: 'block', marginBottom: '8px', color: 'var(--primary-color)' }}>👨‍👩‍👧 Parents & Guardians</strong>
                        <small style={{ color: 'var(--text-secondary)' }}>
                            Concerned about your child's development and looking for initial screening tools.
                        </small>
                    </div>
                    <div style={{ padding: '15px', background: 'var(--neutral-light)', borderRadius: 'var(--border-radius)' }}>
                        <strong style={{ display: 'block', marginBottom: '8px', color: 'var(--primary-color)' }}>👨‍🏫 Educators</strong>
                        <small style={{ color: 'var(--text-secondary)' }}>
                            Teachers observing potential developmental differences in students.
                        </small>
                    </div>
                    <div style={{ padding: '15px', background: 'var(--neutral-light)', borderRadius: 'var(--border-radius)' }}>
                        <strong style={{ display: 'block', marginBottom: '8px', color: 'var(--primary-color)' }}>👨‍⚕️ Healthcare Providers</strong>
                        <small style={{ color: 'var(--text-secondary)' }}>
                            Professionals seeking screening tools for initial assessment.
                        </small>
                    </div>
                    <div style={{ padding: '15px', background: 'var(--neutral-light)', borderRadius: 'var(--border-radius)' }}>
                        <strong style={{ display: 'block', marginBottom: '8px', color: 'var(--primary-color)' }}>📚 Researchers</strong>
                        <small style={{ color: 'var(--text-secondary)' }}>
                            Studying early identification methods in resource-limited settings.
                        </small>
                    </div>
                </div>
            </div>

            <div className="card">
                <div className="card-title">🔧 Technical Details</div>
                <ul style={{ color: 'var(--text-secondary)', lineHeight: '1.8', paddingLeft: '20px' }}>
                    <li><strong>Frontend Framework:</strong> React 18 with Babel for JSX compilation</li>
                    <li><strong>Data Storage:</strong> LocalStorage API for persistent client-side storage</li>
                    <li><strong>Charts:</strong> Chart.js 3.9 for data visualization</li>
                    <li><strong>Voice Features:</strong> Web Speech API for voice instructions (when available)</li>
                    <li><strong>Camera Access:</strong> WebRTC API for webcam access</li>
                    <li><strong>Responsive Design:</strong> CSS Grid and Flexbox for all screen sizes</li>
                    <li><strong>Browser Compatibility:</strong> Modern browsers supporting ES6+ and Web APIs</li>
                    <li><strong>Accessibility:</strong> Semantic HTML and WCAG 2.1 guidelines</li>
                </ul>
            </div>

            <div className="card">
                <div className="card-title">🌍 Goal & Mission</div>
                <p style={{ marginBottom: '15px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                    This platform was created to support early identification of autism spectrum disorder, particularly in regions 
                    with limited access to healthcare resources. By providing an accessible, web-based screening tool, we hope to:
                </p>
                <ul style={{ color: 'var(--text-secondary)', lineHeight: '1.8', paddingLeft: '20px' }}>
                    <li>Raise awareness about autism spectrum disorder and early identification</li>
                    <li>Provide families with an initial screening tool before professional evaluation</li>
                    <li>Support educators in identifying students who may benefit from assessment</li>
                    <li>Reduce barriers to early intervention services</li>
                    <li>Promote neurodiversity and autism acceptance</li>
                    <li>Offer evidence-based educational resources to communities</li>
                    <li>Demonstrate the potential of technology in healthcare accessibility</li>
                </ul>
            </div>

            <div className="card">
                <div className="card-title">📞 Support & Feedback</div>
                <p style={{ marginBottom: '15px', color: 'var(--text-secondary)' }}>
                    If you have questions, feedback, or concerns about this platform, please:
                </p>
                <ul style={{ color: 'var(--text-secondary)', lineHeight: '1.8', paddingLeft: '20px' }}>
                    <li>Review the Resources section for educational materials</li>
                    <li>Contact your healthcare provider with questions about diagnosis</li>
                    <li>Reach out to autism advocacy organizations for additional support</li>
                    <li>Report technical issues through your browser's developer tools</li>
                </ul>
            </div>

            <div className="card" style={{ background: 'linear-gradient(135deg, rgba(0,137,123,0.1), rgba(94,146,243,0.1))', borderLeft: '4px solid var(--primary-color)' }}>
                <div className="card-title">🙏 Thank You</div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 0 }}>
                    Thank you for using this platform. We hope it serves as a helpful tool in understanding and supporting 
                    individuals with autism. Remember: autism is a neurodevelopmental difference, not a deficit. Every autistic 
                    person deserves acceptance, support, and the opportunity to thrive.
                </p>
            </div>
        </div>
    );
};

// Render the application
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
