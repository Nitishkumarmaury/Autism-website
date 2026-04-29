# Developer Guide

## 🔧 Architecture Overview

This is a single-page React application with no build process required. All code is transpiled by Babel in the browser.

### Key Principles
- **Modular:** Each component is independent and reusable
- **Frontend-Only:** No backend dependencies
- **LocalStorage:** All data persists in browser
- **Responsive:** Works on all screen sizes
- **Accessible:** WCAG 2.1 AA compliant

## 📁 Code Structure

### Utilities (`js/utils/`)

#### storageManager.js
Handles all data persistence and retrieval.

```javascript
// Save session data
StorageManager.saveSession({
    type: 'camera_screening',
    duration: 300,
    attentionScore: 85
});

// Get all screening results
const results = StorageManager.getScreeningResults();

// Export all data
const allData = StorageManager.exportData();

// Get statistics
const stats = StorageManager.getSummaryStatistics();
```

**Key Methods:**
- `initialize()` - Sets up localStorage
- `saveSession()` / `getSessions()` - Session management
- `saveScreeningResult()` / `getScreeningResults()` - Assessment results
- `saveGameScore()` / `getGameScores()` - Game data
- `exportData()` - Backup functionality

#### gameLogic.js
Implements all game mechanics and scoring algorithms.

```javascript
// Generate pattern game
const pattern = GameLogic.PatternGame.generatePattern(difficulty);

// Calculate game score
const score = GameLogic.PatternGame.calculateScore(
    patternLength,
    timeSpent,
    mistakeCount
);

// Get performance metrics
const metrics = GameLogic.calculatePerformanceMetrics(gameResults);

// Generate insights
const report = GameLogic.generateGameReport(results);
```

**Game Classes:**
- `PatternGame` - Pattern memory mechanics
- `TrackingGame` - Object tracking mechanics
- `ReactionGame` - Reaction time mechanics

#### screeningLogic.js
Assessment logic and risk determination.

```javascript
// Calculate total score
const scores = ScreeningLogic.calculateScore(answers);

// Determine risk level
const assessment = ScreeningLogic.determineRiskLevel(percentage);

// Generate complete report
const report = ScreeningLogic.generateReport(answers, caregiverInfo);
```

**Questions:**
- 22 structured questions
- 4 assessment categories
- Weighted scoring system
- Risk level determination

#### voiceManager.js
Web Speech API integration for audio features.

```javascript
// Simple text-to-speech
VoiceManager.speak('Hello', { rate: 1.0, pitch: 1.0 });

// Game-specific guidance
VoiceManager.giveInstruction(
    VoiceManager.gameGuidance.patternGame.welcome
);

// Result summary
VoiceManager.readResultsSummary('high', 75);
```

### Components (`js/components/`)

#### Navigation.js
Sidebar navigation component.

```javascript
<Navigation 
    currentTab={currentTab} 
    onTabChange={setCurrentTab} 
/>
```

**Features:**
- Responsive menu
- Mobile toggle
- Active state tracking
- Quick disclaimer

#### CameraModule.js
Live camera screening implementation.

```javascript
// Key features:
- Video stream capture
- Eye contact simulation
- Focus tracking
- Session recording
- Data export
```

**State Management:**
```javascript
const [isStreaming, setIsStreaming] = useState(false);
const [eyeContactDetected, setEyeContactDetected] = useState(null);
const [focusLevel, setFocusLevel] = useState(0);
const [attentionScore, setAttentionScore] = useState(0);
const [sessionTime, setSessionTime] = useState(0);
```

#### GameModule.js
Interactive cognitive games.

```javascript
// Three game types:
- Pattern Memory (sequence recall)
- Object Tracking (visual pursuit)
- Reaction Time (response speed)
```

**Game State:**
```javascript
const [currentGame, setCurrentGame] = useState(null);
const [gameState, setGameState] = useState('selection');
const [gameData, setGameData] = useState({...});
```

#### ScreeningForm.js
Assessment questionnaire component.

```javascript
// Three stages:
1. Caregiver Information
2. Questions Loop
3. Results Display
```

**Form Stages:**
```javascript
setFormStage('caregiver');    // Get info
setFormStage('questions');    // Show questions
setFormStage('results');      // Display results
```

#### Dashboard.js
Analytics and insights hub.

```javascript
// Features:
- Summary statistics
- Game performance charts
- Risk level distribution
- Activity timeline
- Data export/import
```

**Chart Initialization:**
```javascript
new Chart(ctx, {
    type: 'line/doughnut/bar',
    data: {...},
    options: {...}
});
```

#### Resources.js
Educational content and support information.

```javascript
// Content categories:
- Understanding ASD
- Support Strategies
- Professional Resources
- Developmental Milestones
```

#### App.js
Main application component and router.

```javascript
<App /> 
  └─ <Navigation />
  └─ <Dashboard | CameraModule | GameModule | etc />
```

## 🎨 Styling Architecture

### CSS Variables (main.css)
```css
:root {
    --primary-color: #00897b;
    --secondary-color: #5e92f3;
    --success-color: #66bb6a;
    --warning-color: #ffa726;
    --danger-color: #ef5350;
    /* ... more colors ... */
}
```

### Layout System
```css
/* Flexbox */
.flex { display: flex; }
.flex-column { flex-direction: column; }

/* Grid */
.dashboard-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
}

/* Responsive */
@media (max-width: 767px) {
    /* Mobile adjustments */
}
```

### Component Patterns

#### Card
```html
<div class="card">
    <div class="card-title">Title</div>
    <p>Content</p>
</div>
```

#### Button
```html
<button class="btn btn-primary">Click me</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-outline">Outline</button>
```

#### Alert
```html
<div class="alert alert-success">
    <div class="alert-icon">✓</div>
    <div class="alert-content">
        <div class="alert-title">Success</div>
        <div class="alert-message">Message text</div>
    </div>
</div>
```

## 🔄 Data Flow

### Session Flow
```
User Action → Component State → Storage Manager → LocalStorage
                     ↓
              Dashboard Charts ← Analytics
```

### Game Flow
```
Game Start → Game Logic → Scoring → Storage → Dashboard
    ↓
User Input → Validation → Score Update
```

### Screening Flow
```
User Info → Questions Loop → Risk Calculation → Report → Storage
                 ↓
            Voice Guidance
```

## 🧪 Testing

### Manual Testing Checklist

**Camera Module:**
- [ ] Camera starts/stops
- [ ] Video displays correctly
- [ ] Eye contact indicator updates
- [ ] Focus bar changes
- [ ] Session saves

**Games:**
- [ ] Pattern game sequences
- [ ] Tracking game responds
- [ ] Reaction game timing
- [ ] Scores calculate
- [ ] Results display

**Assessment:**
- [ ] All questions load
- [ ] Answers save
- [ ] Risk calculated
- [ ] Report generates
- [ ] Data persists

**Dashboard:**
- [ ] Stats display
- [ ] Charts render
- [ ] Export works
- [ ] Print functions
- [ ] Data clears

### Browser Testing
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile browsers

## 🚀 Performance Optimization

### Current Optimizations
- React lazy rendering
- CSS media queries
- LocalStorage caching
- Minimal external dependencies

### Potential Improvements
```javascript
// Code splitting for components
const Dashboard = React.lazy(() => import('./Dashboard'));

// Debounce tracking updates
const debouncedTrack = debounce(trackBehavior, 500);

// Memoize expensive calculations
const memoizedMetrics = React.useMemo(
    () => calculateMetrics(data),
    [data]
);
```

## 🔐 Security Considerations

### Current Security
- ✓ No external API calls
- ✓ All data local only
- ✓ No authentication needed
- ✓ No database access
- ✓ Browser sandbox protection

### Considerations
- Data in localStorage can be accessed by other tabs
- Clear data when switching between users
- Export data for permanent backup
- Use incognito for private sessions

## 🌐 Browser APIs Used

### MediaDevices (Camera)
```javascript
navigator.mediaDevices.getUserMedia({
    video: { facingMode: 'user' },
    audio: false
})
```

### Web Storage
```javascript
localStorage.setItem('key', JSON.stringify(data));
const data = JSON.parse(localStorage.getItem('key'));
```

### Web Speech API
```javascript
const utterance = new SpeechSynthesisUtterance(text);
window.speechSynthesis.speak(utterance);
```

### Chart.js
```javascript
new Chart(ctx, {
    type: 'line',
    data: {...},
    options: {...}
});
```

## 📚 Adding New Features

### Adding a New Game

1. **Add Game Logic** (gameLogic.js)
```javascript
GameLogic.NewGame = {
    generateContent: function() { /* ... */ },
    calculateScore: function(metrics) { /* ... */ }
};
```

2. **Create Component** (NewGame.js)
```javascript
const NewGameComponent = () => {
    const [gameState, setGameState] = useState(null);
    // Implementation
};
```

3. **Add to Game Module** (GameModule.js)
```javascript
<button onClick={startNewGame}>
    New Game
</button>
```

### Adding Assessment Questions

1. **Edit screeningLogic.js**
```javascript
{
    id: 'new_q_1',
    category: 'category_name',
    question: 'Question text?',
    reverse: false,
    options: [
        { label: 'Option 1', value: 0 },
        // ...
    ]
}
```

2. **Update category weights** if needed
3. **Test risk calculation**

### Adding Resources

1. **Edit Resources.js**
```javascript
const resources = {
    new_category: {
        title: 'Category Title',
        icon: '📚',
        items: [
            { title: '...', content: '...', tips: [...] }
        ]
    }
};
```

## 🐛 Debugging

### Enable Console Logs
```javascript
// In utilities
console.log('Data:', data);
console.error('Error:', error);
console.warn('Warning:', warning);
```

### Check Storage
```javascript
// In browser console
localStorage.getItem('asd_sessions')
JSON.parse(localStorage.getItem('asd_screening_results'))
StorageManager.exportData()
```

### Monitor React State
```javascript
// React DevTools browser extension
// Add debugger statements in components
debugger;
```

## 📦 Dependencies

### External Libraries
```javascript
// React (via CDN)
<script src="react.production.min.js"></script>

// Chart.js (via CDN)
<script src="chart.min.js"></script>

// Babel (for JSX transpilation)
<script src="babel.min.js"></script>
```

### No Node.js/NPM required!

## 🔄 Version Control Tips

### Important Files to Track
- index.html
- styles/main.css
- styles/responsive.css
- js/utils/*.js
- js/components/*.js
- js/App.js
- README.md

### Ignore Files
- Browser cache
- Local data (optional)
- Temporary files

## 📖 Code Standards

### Naming Conventions
```javascript
// Components - PascalCase
const Dashboard = () => {}

// Functions - camelCase
const calculateScore = () => {}

// Constants - UPPER_SNAKE_CASE
const MAX_SCORE = 100;

// CSS classes - kebab-case
<div class="game-board"></div>
```

### Comments
```javascript
/**
 * Brief function description
 * @param {type} name - Parameter description
 * @returns {type} Return description
 */
function example(name) {
    // Implementation
}
```

## 🎯 Future Development Roadmap

### Priority 1 (High Value)
- [ ] Multi-language support
- [ ] More comprehensive games
- [ ] Advanced analytics
- [ ] Print-friendly reports

### Priority 2 (Medium Value)
- [ ] Offline functionality
- [ ] Progressive Web App (PWA)
- [ ] Dark mode
- [ ] Data import from JSON

### Priority 3 (Nice to Have)
- [ ] Mobile app wrapper
- [ ] Cloud sync option
- [ ] Wearable integration
- [ ] Family member access
- [ ] Video tutorials

## 📞 Contributing

### To Modify This Project
1. Understand the current architecture
2. Make changes in modular components
3. Test thoroughly
4. Update documentation
5. Backup original version

### Best Practices
- Keep components focused
- Use descriptive naming
- Add comments for complex logic
- Test on multiple browsers
- Maintain responsive design
- Consider accessibility
- Back up data frequently

---

**Need help?** Reference the main README.md or QUICKSTART.md
