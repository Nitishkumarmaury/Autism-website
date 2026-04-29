/**
 * Navigation Component - Sidebar navigation for app
 */

const Navigation = ({ currentTab, onTabChange }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'camera', label: 'Camera Screening', icon: '🎥' },
        { id: 'game', label: 'Interactive Games', icon: '🎮' },
        { id: 'screening', label: 'Assessment Form', icon: '📋' },
        { id: 'resources', label: 'Resources', icon: '📚' },
        { id: 'about', label: 'About', icon: 'ℹ️' }
    ];

    const handleTabChange = (tabId) => {
        onTabChange(tabId);
        setIsMobileMenuOpen(false);
    };

    return (
        <>
            {/* Mobile Menu Toggle */}
            <button 
                className="menu-toggle" 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                style={{ display: 'none', marginBottom: '10px' }}
                id="mobileMenuToggle"
            >
                ☰
            </button>

            {/* Sidebar Navigation */}
            <nav className={`sidebar-nav ${isMobileMenuOpen ? 'open' : ''}`}>
                <div className="nav-header">
                    <h2>🧠 ASD Platform</h2>
                    <p>Early Screening & Support</p>
                </div>

                <ul className="nav-menu">
                    {menuItems.map(item => (
                        <li key={item.id} className="nav-item">
                            <button
                                className={`nav-link ${currentTab === item.id ? 'active' : ''}`}
                                onClick={() => handleTabChange(item.id)}
                            >
                                <span className="nav-icon">{item.icon}</span>
                                <span>{item.label}</span>
                            </button>
                        </li>
                    ))}
                </ul>

                <div style={{ 
                    padding: '20px', 
                    marginTop: 'auto', 
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    fontSize: '12px',
                    color: 'rgba(255,255,255,0.7)'
                }}>
                    <p><strong>Disclaimer:</strong> This tool is for educational and screening purposes only. 
                    It is not a diagnostic instrument. Please consult with qualified healthcare professionals 
                    for diagnosis and treatment.</p>
                </div>
            </nav>
        </>
    );
};
