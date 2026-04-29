# 📁 Complete File Directory

This document provides a complete overview of all files in the ASD Early Screening & Support Platform project.

## 🗂️ Project Structure

```
autism/
│
├── 📄 index.html                          # Main application entry point
│
├── 📚 Documentation Files
│   ├── README.md                          # Comprehensive user guide
│   ├── QUICKSTART.md                      # Quick start tutorial
│   ├── DEVELOPER.md                       # Developer technical guide
│   ├── ASSESSMENT_METHODOLOGY.md          # Assessment details
│   ├── PROJECT_SUMMARY.md                 # Project completion summary
│   └── FILE_DIRECTORY.md                  # This file
│
├── 🎨 styles/
│   ├── main.css                           # Primary stylesheet (1000+ lines)
│   └── responsive.css                     # Mobile/responsive styles (500+ lines)
│
└── 🔧 js/
    ├── utils/                             # Utility functions
    │   ├── storageManager.js              # Data persistence
    │   ├── gameLogic.js                   # Game mechanics
    │   ├── screeningLogic.js              # Assessment logic
    │   └── voiceManager.js                # Voice features
    │
    ├── components/                        # React components
    │   ├── Navigation.js                  # Sidebar navigation
    │   ├── CameraModule.js                # Live camera screening
    │   ├── GameModule.js                  # Interactive games
    │   ├── ScreeningForm.js               # Assessment form
    │   ├── Dashboard.js                   # Analytics dashboard
    │   └── Resources.js                   # Educational resources
    │
    └── App.js                             # Main application component
```

## 📋 File Descriptions

### Root Files

#### index.html
- **Purpose:** Application entry point
- **Size:** ~50 lines
- **Contents:**
  - HTML structure
  - Meta tags
  - External library imports
  - React root div
  - Script loading order

### Documentation

#### README.md
- **Length:** ~600 lines
- **Audience:** End users
- **Covers:**
  - Project overview
  - Feature descriptions
  - Installation guide
  - Usage instructions
  - Technical architecture
  - Troubleshooting
  - Resources

#### QUICKSTART.md
- **Length:** ~400 lines
- **Audience:** First-time users
- **Covers:**
  - 3-step getting started
  - First-time walkthrough
  - Module tutorials
  - Tips and tricks
  - FAQ
  - Troubleshooting quick fixes

#### DEVELOPER.md
- **Length:** ~600 lines
- **Audience:** Developers
- **Covers:**
  - Architecture overview
  - Code structure
  - Component details
  - Data flow
  - Styling system
  - How to extend
  - Performance tips

#### ASSESSMENT_METHODOLOGY.md
- **Length:** ~500 lines
- **Audience:** Professionals
- **Covers:**
  - Assessment structure
  - Domain explanations
  - Question details
  - Scoring methodology
  - Risk interpretation
  - Professional guidelines

#### PROJECT_SUMMARY.md
- **Length:** ~400 lines
- **Audience:** All stakeholders
- **Covers:**
  - Completion summary
  - Deliverables list
  - Feature matrix
  - Code statistics
  - Quality metrics
  - Next steps

#### FILE_DIRECTORY.md
- **This file** - Navigation guide

### Styling (styles/)

#### main.css
- **Length:** 1000+ lines
- **Purpose:** Primary stylesheet
- **Sections:**
  - CSS Variables
  - Layout system
  - Navigation styles
  - Cards and containers
  - Buttons
  - Forms
  - Video/camera
  - Games
  - Dashboard
  - Modals
  - Alerts
  - Utilities

#### responsive.css
- **Length:** 500+ lines
- **Purpose:** Mobile responsive design
- **Breakpoints:**
  - Large screens (1024px+)
  - Tablets (768-1024px)
  - Mobile (480-767px)
  - Extra small (<480px)
  - Landscape orientation
  - Print styles

### JavaScript Utilities (js/utils/)

#### storageManager.js
- **Length:** ~200 lines
- **Purpose:** Data persistence
- **Functions:**
  - `initialize()` - Setup localStorage
  - `saveSession()` / `getSessions()`
  - `saveScreeningResult()` / `getScreeningResults()`
  - `saveGameScore()` / `getGameScores()`
  - `getUserProfile()` / `updateUserProfile()`
  - `exportData()` - Backup functionality
  - `clearAllData()` - Data reset
  - `getSummaryStatistics()`

#### gameLogic.js
- **Length:** ~250 lines
- **Purpose:** Game mechanics
- **Classes:**
  - `PatternGame` - Sequence memory
  - `TrackingGame` - Visual tracking
  - `ReactionGame` - Reaction time
- **Functions:**
  - Score calculation
  - Performance metrics
  - Report generation
  - Insights generation

#### screeningLogic.js
- **Length:** ~350 lines
- **Purpose:** Assessment logic
- **Constants:**
  - `SCREENING_CATEGORIES` - 4 domains
  - `SCREENING_QUESTIONS` - 22 items
- **Functions:**
  - `calculateScore()` - Score processing
  - `determineRiskLevel()` - Risk assessment
  - `generateReport()` - Report creation
  - `generateCategoryInsights()`
  - `getCategoryMessage()`

#### voiceManager.js
- **Length:** ~200 lines
- **Purpose:** Web Speech API
- **Functions:**
  - `speak()` - Text-to-speech
  - `stop()` - Stop speaking
  - `giveInstruction()` - Instructional speech
  - `readResultsSummary()`
  - `initialize()` - Voice setup
- **Objects:**
  - `gameGuidance` - Game instructions
  - `formGuidance` - Form guidance
  - `motivation` - Encouragement

### React Components (js/components/)

#### Navigation.js
- **Purpose:** Sidebar navigation
- **Features:**
  - Tab selection
  - Mobile menu toggle
  - Menu items
  - Disclaimer display
- **Size:** ~60 lines

#### CameraModule.js
- **Purpose:** Live camera screening
- **Features:**
  - Webcam access
  - Eye contact detection simulation
  - Focus tracking
  - Session recording
- **Size:** ~300 lines
- **State Variables:**
  - `hasCamera`
  - `isStreaming`
  - `eyeContactDetected`
  - `focusLevel`
  - `attentionScore`
  - `sessionTime`
- **Key Methods:**
  - `startCamera()`
  - `stopCamera()`
  - `startBehavioralTracking()`
  - `endSession()`

#### GameModule.js
- **Purpose:** Interactive cognitive games
- **Games Included:**
  - Pattern Memory Game
  - Object Tracking Game
  - Reaction Time Game
- **Size:** ~400 lines
- **State Management:**
  - `currentGame`
  - `gameState`
  - Individual game states
- **Key Methods:**
  - `startPatternGame()`
  - `startTrackingGame()`
  - `startReactionGame()`
  - Score calculation methods

#### ScreeningForm.js
- **Purpose:** Assessment questionnaire
- **Structure:**
  - 3-stage form (info → questions → results)
  - 22 assessment questions
  - Risk calculation
- **Size:** ~450 lines
- **Form Stages:**
  - Caregiver information
  - Question loop
  - Results display
- **Key Methods:**
  - `handleCaregiverSubmit()`
  - `handleAnswer()`
  - `handleSubmitForm()`

#### Dashboard.js
- **Purpose:** Analytics and insights
- **Features:**
  - Summary statistics
  - Performance charts
  - Activity timeline
  - Data management
- **Size:** ~400 lines
- **Charts:**
  - Game performance trend (line chart)
  - Risk level distribution (doughnut chart)
  - Activity timeline (bar chart)
- **Key Methods:**
  - `initializeCharts()`
  - `handleExportData()`
  - `handleClearData()`

#### Resources.js
- **Purpose:** Educational materials
- **Sections:**
  - Understanding ASD
  - Support strategies
  - Professional resources
  - Developmental milestones
- **Size:** ~500 lines
- **Content:**
  - 15+ educational items
  - Expandable sections
  - External resources
  - Quick tips

#### App.js
- **Purpose:** Main application
- **Components:**
  - Header with title
  - Navigation sidebar
  - Content router
  - Footer
- **Size:** ~200 lines
- **About Tab:**
  - Complete feature overview
  - Platform information
  - Disclaimer
  - About text

## 📊 File Statistics

### Code Files
| File | Language | Lines | Type |
|------|----------|-------|------|
| index.html | HTML | 50 | Structure |
| main.css | CSS | 1000+ | Styling |
| responsive.css | CSS | 500+ | Styling |
| storageManager.js | JavaScript | 200 | Utility |
| gameLogic.js | JavaScript | 250 | Utility |
| screeningLogic.js | JavaScript | 350 | Utility |
| voiceManager.js | JavaScript | 200 | Utility |
| Navigation.js | React | 60 | Component |
| CameraModule.js | React | 300 | Component |
| GameModule.js | React | 400 | Component |
| ScreeningForm.js | React | 450 | Component |
| Dashboard.js | React | 400 | Component |
| Resources.js | React | 500 | Component |
| App.js | React | 200 | Component |
| **TOTAL CODE** | - | **~5,500** | - |

### Documentation Files
| File | Lines | Words | Purpose |
|------|-------|-------|---------|
| README.md | ~600 | ~4,000 | User guide |
| QUICKSTART.md | ~400 | ~2,500 | Quick reference |
| DEVELOPER.md | ~600 | ~4,000 | Developer guide |
| ASSESSMENT_METHODOLOGY.md | ~500 | ~3,500 | Professional guide |
| PROJECT_SUMMARY.md | ~400 | ~2,500 | Summary |
| FILE_DIRECTORY.md | ~300 | ~1,500 | Navigation |
| **TOTAL DOCS** | **~2,800** | **~18,000** | - |

## 🎯 How to Navigate

### For End Users
1. Start with **README.md** for overview
2. Read **QUICKSTART.md** for getting started
3. Open **index.html** in browser
4. Explore dashboard and modules

### For Developers
1. Review **README.md** for architecture
2. Read **DEVELOPER.md** for code details
3. Examine **js/utils/** for logic
4. Study **js/components/** for UI
5. Check **styles/** for styling

### For Professionals
1. Read **README.md** overview
2. Study **ASSESSMENT_METHODOLOGY.md**
3. Review **DEVELOPER.md** for technical details
4. Use **QUICKSTART.md** for operation

### For Researchers
1. Start with **PROJECT_SUMMARY.md**
2. Read **ASSESSMENT_METHODOLOGY.md**
3. Review **DEVELOPER.md** for extensibility
4. Study **gameLogic.js** and **screeningLogic.js**

## 📱 File Access

### Opening Files
- **index.html** - Double-click or open in browser
- **CSS Files** - Auto-loaded from index.html
- **JS Files** - Auto-loaded from index.html
- **MD Files** - Open with text editor or Markdown viewer

### Recommended Readers
- **Markdown Files** - GitHub, VS Code, any text editor
- **HTML** - Any web browser
- **CSS/JS** - Text editor or IDE
- **Images** - Image viewer

## 🔄 File Dependencies

### Load Order (from index.html)
1. HTML structure and meta tags
2. CSS files (styles/main.css, responsive.css)
3. Chart.js library (CDN)
4. React libraries (CDN)
5. Babel for JSX transpilation
6. Utility scripts (storageManager, gameLogic, etc.)
7. Component scripts
8. App.js (main application)

### Internal Dependencies
- **App.js** → Depends on all components
- **Dashboard.js** → Uses StorageManager + GameLogic
- **ScreeningForm.js** → Uses StorageManager + ScreeningLogic
- **GameModule.js** → Uses GameLogic + StorageManager
- **CameraModule.js** → Uses StorageManager + VoiceManager

## 🛠️ Working with Files

### Modifying Styles
1. Edit **styles/main.css** for general changes
2. Edit **styles/responsive.css** for mobile changes
3. Changes take effect on page refresh

### Adding Game
1. Add game logic to **js/utils/gameLogic.js**
2. Add component to **js/components/GameModule.js**
3. Update styling in **styles/main.css**

### Modifying Assessment
1. Edit questions in **js/utils/screeningLogic.js**
2. Update form in **js/components/ScreeningForm.js**
3. Adjust weights if needed

### Adding Resources
1. Edit **js/components/Resources.js**
2. Add content to resources object
3. Styling auto-applied

## 📝 File Naming Conventions

### React Components
- PascalCase (e.g., `CameraModule.js`)
- Descriptive names
- One component per file

### Utilities
- camelCase (e.g., `storageManager.js`)
- Noun describing purpose
- Organized in utils folder

### Styles
- kebab-case in CSS (e.g., `.game-board`)
- main.css for structure
- responsive.css for mobile

### Documentation
- UPPERCASE_WITH_UNDERSCORES.md
- Clear descriptive names
- In root directory

## 🔍 Finding Code

### By Feature
- **Camera:** Search for "CameraModule"
- **Games:** Look in "GameModule.js"
- **Data:** Check "storageManager.js"
- **Assessment:** See "screeningLogic.js"
- **Styling:** Check "main.css"

### By Function
- **Storage:** storageManager.js
- **Games:** gameLogic.js
- **Screening:** screeningLogic.js
- **Voice:** voiceManager.js
- **UI:** components/ folder

## 🚀 Deployment

### Single File Deployment
1. Upload **index.html** to web server
2. Create **styles/** folder
3. Create **js/** folder with subfolders
4. Upload all files maintaining structure
5. Files are all static - no processing needed

### Localhost Testing
```bash
python -m http.server 8000
# or
php -S localhost:8000
# or
node http-server
```

## 📚 Learning Path

1. **Start Here:** README.md
2. **Quick Start:** QUICKSTART.md
3. **Understanding:** PROJECT_SUMMARY.md
4. **Deep Dive:** DEVELOPER.md
5. **Methodology:** ASSESSMENT_METHODOLOGY.md
6. **Code Review:** Start with App.js

---

## 📞 Quick Reference

**Need help opening the app?** → QUICKSTART.md
**Want to understand features?** → README.md
**Ready to code?** → DEVELOPER.md
**Assessing students?** → ASSESSMENT_METHODOLOGY.md
**Project overview?** → PROJECT_SUMMARY.md

**Last Updated:** April 2026
**Total Files:** 20+ files
**Total Size:** ~50KB HTML/CSS/JS
**Ready to Deploy:** YES ✅
