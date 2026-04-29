# 🧠 ASD Early Screening & Support Platform

A fully functional, frontend-only web application for autism spectrum disorder (ASD) early screening, behavioral assessment, and family support.

## 📋 Overview

This platform provides an accessible, browser-based tool for:
- **Early Screening:** Comprehensive questionnaire for identifying potential ASD characteristics
- **Behavioral Tracking:** Interactive games and camera-based activity monitoring
- **Educational Resources:** Information about autism, support strategies, and developmental milestones
- **Progress Monitoring:** Dashboard with analytics and trend visualization

## ✨ Key Features

### 🎥 Live Camera Screening Module
- Real-time eye contact detection simulation
- Focus level tracking
- Attention score calculation
- Session recording and analysis
- Visual feedback indicators

### 🎮 Interactive Cognitive Games
- **Pattern Memory Game:** Sequence memorization and recall
- **Object Tracking Game:** Visual tracking and reaction speed
- **Reaction Time Game:** Response speed measurement
- Automatic scoring and performance metrics
- Progress tracking across sessions

### 📋 Assessment Form
- 22-item standardized screening questionnaire
- Covers 4 developmental domains:
  - Social Communication (7 questions)
  - Behavioral Patterns (6 questions)
  - Motor Skills (5 questions)
  - Sensory Processing (4 questions)
- Risk level determination (Low/Medium/High)
- Comprehensive report generation

### 📊 Dashboard & Analytics
- Session history and statistics
- Game performance trends
- Risk level distribution
- Activity timeline
- Data export/backup functionality
- Charts and visualizations

### 📚 Educational Resources
- Understanding ASD
- Early signs and characteristics
- Myths and facts
- Support strategies
- Developmental milestones
- Professional resources

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- Optional: Webcam for camera module
- Optional: Microphone for voice guidance

### Installation

1. **Extract the files**
   ```bash
   # All files are ready to use in the autism folder
   cd /path/to/autism
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     python -m http.server 8000
     # Then visit http://localhost:8000
     ```

3. **No build process needed!**
   - This is a pure frontend application
   - No dependencies to install
   - No compilation required

## 📁 Project Structure

```
autism/
├── index.html                 # Main HTML file
├── styles/
│   ├── main.css              # Main styling
│   └── responsive.css        # Mobile/responsive styles
├── js/
│   ├── utils/
│   │   ├── storageManager.js    # Data persistence (localStorage)
│   │   ├── gameLogic.js         # Game mechanics and scoring
│   │   ├── screeningLogic.js    # Assessment and risk calculation
│   │   └── voiceManager.js      # Web Speech API integration
│   └── components/
│       ├── Navigation.js        # Sidebar navigation
│       ├── CameraModule.js      # Webcam screening component
│       ├── GameModule.js        # Interactive games
│       ├── ScreeningForm.js     # Assessment questionnaire
│       ├── Dashboard.js         # Analytics and insights
│       └── Resources.js         # Educational materials
└── README.md                 # This file
```

## 🎯 How to Use

### 1. Dashboard
- View all your screening history and game scores
- Monitor trends with interactive charts
- Export your data for backup

### 2. Camera Screening
- Click "Start Camera" to enable your webcam
- System simulates eye contact and focus tracking
- Session data saves automatically when you end

### 3. Interactive Games
- Play pattern memory, object tracking, or reaction games
- Scores are automatically calculated
- Results contribute to your dashboard

### 4. Assessment Form
- Answer screening questions honestly
- Based on your responses, you get a risk level assessment
- Results are saved and can be exported

### 5. Resources
- Learn about autism spectrum disorder
- Get support strategies for home and school
- Find links to professional resources

## 💾 Data & Storage

### How Data is Stored
- **Location:** Browser's localStorage (your device only)
- **Privacy:** No data is sent to any server
- **Persistence:** Data survives browser restarts
- **Clearing:** Data is deleted only if you clear browser cache or manually reset

### Backing Up Your Data
```javascript
// Data automatically exported from Dashboard > Data Management
// Downloads as: asd-screening-data-YYYY-MM-DD.json
```

### Data Structure
```json
{
  "sessions": [...],           // Camera and game sessions
  "screeningResults": [...],   // Assessment results
  "gameScores": [...],         // Game performance data
  "userProfile": {...},        // User information
  "exportDate": "..."          // Export timestamp
}
```

## 🔧 Technical Architecture

### Frontend Technologies
- **React 18** - UI framework
- **Babel** - JSX transpilation
- **Chart.js** - Data visualization
- **CSS3** - Modern styling
- **Web APIs** - Camera, microphone, storage

### Core Components

#### StorageManager
Handles all data persistence:
```javascript
StorageManager.saveSession(data)
StorageManager.getScreeningResults()
StorageManager.exportData()
```

#### GameLogic
Implements game mechanics and scoring:
```javascript
GameLogic.PatternGame.generatePattern(difficulty)
GameLogic.calculatePerformanceMetrics(results)
GameLogic.generateGameReport(results)
```

#### ScreeningLogic
Assessment logic and risk calculation:
```javascript
ScreeningLogic.calculateScore(answers)
ScreeningLogic.determineRiskLevel(percentage)
ScreeningLogic.generateReport(answers, caregiverInfo)
```

#### VoiceManager
Web Speech API integration:
```javascript
VoiceManager.speak(text, options)
VoiceManager.giveInstruction(instruction)
VoiceManager.readResultsSummary(riskLevel, score)
```

## 🎮 Game Mechanics

### Pattern Memory Game
- **Mechanics:** Watch and repeat light sequences
- **Difficulty:** Pattern length increases with level
- **Scoring:** Based on pattern length, time, and mistakes
- **Focus Tracking:** Measures accuracy

### Object Tracking Game
- **Mechanics:** Tap moving object on screen
- **Duration:** 30-second sessions
- **Scoring:** Based on hits, accuracy, reaction time
- **Performance:** Tracks visual-motor coordination

### Reaction Time Game
- **Mechanics:** Tap when target appears
- **Trials:** 5 trials per session
- **Scoring:** Based on speed and consistency
- **Analysis:** Calculates reaction time statistics

## 📊 Assessment Categories

### Social Communication (35% weight)
- Eye contact and name response
- Social initiation and gestures
- Turn-taking and sharing
- Language use patterns
- Emotional awareness

### Behavioral Patterns (30% weight)
- Repetitive behaviors
- Intense interests
- Resistance to change
- Imaginative play
- Object arrangement vs. creative play

### Motor Skills (20% weight)
- Balance and coordination
- Fine motor abilities
- Unusual movement patterns
- Age-appropriate activities
- Bilateral coordination

### Sensory Processing (15% weight)
- Sound sensitivity
- Touch preferences
- Food/texture preferences
- Light sensitivity

## ⚠️ Important Disclaimers

**This is NOT a diagnostic tool.**
- Cannot provide formal autism diagnosis
- Simulated AI behavior for educational purposes
- Should not replace professional evaluation
- Always consult qualified healthcare providers

**Data Privacy:**
- All data stored locally only
- No cloud storage or external servers
- Clear your browser data to delete information
- Regular backups recommended

## 🌐 Browser Compatibility

### Fully Supported
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Features by Browser
- **Camera Access:** Requires HTTPS or localhost
- **Voice Features:** Not available in all browsers
- **Chart.js:** All modern browsers
- **LocalStorage:** All supported browsers

## ♿ Accessibility Features

- Semantic HTML structure
- WCAG 2.1 AA compliant
- Keyboard navigation support
- High contrast mode compatible
- Screen reader friendly
- Readable font sizes
- Touch-friendly button sizes on mobile

## 🚨 Troubleshooting

### Camera Not Working
- Check browser permissions
- Ensure HTTPS or localhost
- Try different browser
- Restart browser

### Voice Not Playing
- Check browser speaker volume
- Enable audio permissions
- Some browsers require user interaction first
- Voice may not be available in your region

### Data Not Saving
- Check if localStorage is enabled
- Clear browser cache and retry
- Check available storage space
- Try private/incognito mode

### Slow Performance
- Close other applications
- Clear browser cache
- Try different browser
- Disable extensions

## 📱 Mobile Usage

### Responsive Design
- Automatically adapts to screen size
- Touch-friendly interface
- Mobile-optimized games
- Collapsible navigation

### Recommended Devices
- Tablets (minimum 7-inch screen)
- Smartphones (minimum 5-inch screen)
- Desktop/Laptop (optimal experience)

## 🔒 Security & Privacy

- **No External Servers:** All processing happens locally
- **No Data Collection:** We don't collect or transmit data
- **Browser-Based:** Complete control over your information
- **Secure:** No authentication or login required
- **Anonymous:** No personal identification

## 📝 Notes for Professionals

### For Healthcare Providers
- Use as supplementary screening tool
- Combine with clinical observation
- Follow up with formal diagnostic assessment
- Refer to validated diagnostic instruments

### For Educators
- Document specific behaviors observed
- Share data with parents/guardians
- Use for classroom accommodation planning
- Refer to specialists for evaluation

### For Researchers
- Platform demonstrates feasibility of web-based screening
- Modular design allows for research modifications
- Export function enables data collection
- Consider ethical approval for research use

## 🎓 Educational Resources Included

- ASD Overview
- Early Signs
- Myths vs. Facts
- Home Support Strategies
- School Support Strategies
- Caregiver Self-Care
- Developmental Milestones
- Intervention Types
- Links to Professional Organizations

## 🌟 Strengths of This Platform

1. **Accessibility:** No installation, works on any device with a browser
2. **Privacy:** 100% local data storage, no external servers
3. **Comprehensive:** Multiple screening methods in one app
4. **Educational:** Built-in resources and support materials
5. **Modular:** Easy to understand and modify
6. **Engaging:** Interactive games and voice guidance
7. **Scalable:** React architecture allows for expansion
8. **Open:** Can be hosted freely or modified for specific needs

## 🔮 Future Enhancement Ideas

- Multi-language support
- Offline mode improvements
- Video demonstrations
- More game variants
- Parent coaching modules
- Progress reports generation
- Integration with wearables
- Machine learning enhancements
- Research collaboration features
- Mobile app version

## 📞 Support Resources

### International
- Autism Speaks: https://www.autismspeaks.org
- The Autism Society: https://www.autism-society.org
- Autistic Self Advocacy Network: https://autisticadvocacy.org

### Medical
- CDC Autism: https://www.cdc.gov/autism
- NIMH Autism: https://www.nimh.nih.gov

### Regional
- Check local health departments
- Consult pediatricians
- Contact school districts

## 📄 License & Attribution

This educational platform is provided as-is for non-commercial educational and screening purposes. Please cite appropriately if used in research or professional contexts.

## ⚖️ Legal Notice

This platform is provided for educational purposes only. It is not medical advice. Users are responsible for consulting qualified healthcare professionals. The developers assume no liability for decisions made based on this tool's output.

## 🙏 Acknowledgments

- Built with React, Chart.js, and Web APIs
- Designed for accessibility and ease of use
- Created to support early identification in underserved communities
- Educational reference materials compiled from public health sources

---

**Remember:** Every person with autism is unique. Neurodiversity is something to understand, support, and celebrate.

**Version:** 1.0
**Last Updated:** 2024
**Status:** Active Development
