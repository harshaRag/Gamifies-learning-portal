# 🎓 Gamified Learning Portal (LearnHub)

A modern, engaging Learning Management System (LMS) built with React and Vite that gamifies the learning experience. Earn XP, unlock badges, maintain learning streaks, and compete on leaderboards as you master new skills!

![LearnHub Hero](https://via.placeholder.com/800x400/3b82f6/ffffff?text=LearnHub+Screenshot)

## 🌟 Features

### Core Learning Features
- **📚 Comprehensive Courses**: Structured learning paths covering JavaScript, React, CSS, Python, and Web Design
- **🧠 Interactive Quizzes**: Multiple-choice challenges with immediate feedback and scoring
- **📖 Progressive Lessons**: Step-by-step learning modules with completion tracking
- **🎯 Skill-Based Organization**: Courses categorized by difficulty (Beginner, Intermediate, Advanced)

### Gamification System
- **⚡ Experience Points (XP)**: Earn points for lessons (+10 XP) and quizzes (+50 XP)
- **🏆 Achievement Badges**: Unlock special badges for milestones and accomplishments
- **🔥 Learning Streaks**: Daily activity tracking with bonus XP rewards (+15 XP)
- **📊 Leaderboards**: Global rankings to foster friendly competition
- **📈 Level System**: Progress through levels based on accumulated XP

### User Experience
- **👤 Personal Profiles**: Customizable profiles with progress tracking and statistics
- **📱 Responsive Design**: Mobile-first approach works on all devices
- **♿ Accessibility**: Keyboard navigation, ARIA labels, and screen reader support
- **🎨 Modern UI**: Clean, intuitive interface built with Tailwind CSS

## 🚀 Live Demo

**GitHub Pages**: [https://yourusername.github.io/gamified-learning-portal/](https://yourusername.github.io/gamified-learning-portal/)

## 📸 Screenshots

| Home Page | Courses | Quiz Challenge |
|-----------|---------|----------------|
| ![Home](https://via.placeholder.com/250x150/3b82f6/ffffff?text=Home) | ![Courses](https://via.placeholder.com/250x150/10b981/ffffff?text=Courses) | ![Quiz](https://via.placeholder.com/250x150/f59e0b/ffffff?text=Quiz) |

| Leaderboard | Profile | About |
|-------------|---------|-------|
| ![Leaderboard](https://via.placeholder.com/250x150/8b5cf6/ffffff?text=Leaderboard) | ![Profile](https://via.placeholder.com/250x150/ef4444/ffffff?text=Profile) | ![About](https://via.placeholder.com/250x150/6b7280/ffffff?text=About) |

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite 4
- **Styling**: Tailwind CSS 3
- **Routing**: React Router DOM 6
- **State Management**: React Hooks + localStorage
- **Data Persistence**: Browser localStorage (no backend required)
- **Deployment**: GitHub Pages with Actions

## 📁 Project Structure

```
gamified-learning-portal/
├── public/
│   ├── favicon.svg
│   └── (screenshot images)
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── BadgePill.jsx
│   │   ├── Button.jsx
│   │   ├── CourseCard.jsx
│   │   ├── Footer.jsx
│   │   ├── Input.jsx
│   │   ├── LeaderboardTable.jsx
│   │   ├── Modal.jsx
│   │   ├── NavBar.jsx
│   │   ├── PageContainer.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── QuizQuestion.jsx
│   │   ├── Select.jsx
│   │   ├── StreakIndicator.jsx
│   │   ├── Toast.jsx
│   │   └── XPIndicator.jsx
│   ├── data/                # Mock data and seeds
│   │   └── seed.js
│   ├── routes/              # Page components
│   │   ├── About.jsx
│   │   ├── Challenge.jsx    # Quiz/Challenge page
│   │   ├── CourseDetail.jsx
│   │   ├── Courses.jsx
│   │   ├── Home.jsx
│   │   ├── Leaderboard.jsx
│   │   └── Profile.jsx
│   ├── state/               # State management
│   │   ├── date.js          # Date utility functions
│   │   ├── gamification.js  # XP, badges, streaks logic
│   │   ├── selectors.js     # Data selectors and computed values
│   │   └── storage.js       # localStorage helpers
│   ├── styles/
│   │   └── globals.css      # Global styles and Tailwind imports
│   ├── App.jsx              # Main app component
│   └── main.jsx             # React entry point
├── .github/
│   └── workflows/
│       └── deploy.yml       # GitHub Pages deployment
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 📊 Data Model Overview

### User Profile
```javascript
{
  id: "me",
  name: "Your Name",
  xp: 150,
  badges: ["first-steps", "quiz-whiz"],
  currentStreak: 3,
  lastActiveDate: "2025-08-12T10:30:00.000Z",
  progress: {
    "js-basics": {
      completedLessons: 3,
      totalLessons: 5,
      quizzesCompleted: 1
    }
  }
}
```

### Course Structure
```javascript
{
  id: "js-basics",
  title: "JavaScript Basics",
  description: "Master the fundamentals...",
  difficulty: "Beginner",
  tags: ["javascript", "fundamentals"],
  estimatedTime: "4 hours",
  lessons: [
    { id: "l1", title: "Variables and Data Types" },
    // ...more lessons
  ],
  quiz: {
    questions: [
      {
        id: "q1",
        prompt: "What is the correct way to declare a variable?",
        choices: ["var x = 5;", "variable x = 5;", "v x = 5;", "declare x = 5;"],
        correctIndex: 0
      }
      // ...more questions
    ]
  }
}
```

### Badge System
```javascript
{
  id: "first-steps",
  name: "First Steps",
  description: "Earn your first XP",
  icon: "🎯",
  requirement: "earn_xp"
}
```

## 🎮 Gamification Rules

### XP (Experience Points)
- **Complete Lesson**: +10 XP
- **Pass Quiz**: +50 XP  
- **Perfect Quiz Score**: +25 XP bonus
- **Daily Streak**: +15 XP per day (consecutive learning days)

### Level System
- **Level Calculation**: `Math.floor(totalXP / 100) + 1`
- **Every 100 XP = 1 Level**
- **Level Progress**: Visual progress bars show XP toward next level

### Badge Requirements
- **🎯 First Steps**: Earn any XP (first activity)
- **🧠 Quiz Whiz**: Complete 3 quizzes
- **🔥 Streak Starter**: Maintain 3-day learning streak  
- **🏆 Course Crusher**: Complete 1 full course (all lessons + quiz)

### Learning Streaks
- **Tracking**: Based on `lastActiveDate` in user profile
- **Streak Bonus**: +15 XP for each day in streak (after day 1)
- **Reset Logic**: Streak resets if no activity for >1 day
- **Activities**: Lesson completion or quiz submission counts

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Modern web browser
- Git (for cloning)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/gamified-learning-portal.git
   cd gamified-learning-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Available Scripts

```bash
npm run dev      # Start development server (Vite)
npm run build    # Build for production
npm run preview  # Preview production build locally
npm run lint     # Run ESLint
```

## 🌐 Deployment

### GitHub Pages (Automated)

The project includes a GitHub Actions workflow that automatically deploys to GitHub Pages on every push to the `main` branch.

#### Setup Instructions:

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/gamified-learning-portal.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository Settings
   - Navigate to "Pages" in the sidebar  
   - Under "Source", select "GitHub Actions"
   - The workflow will trigger automatically on the next push

3. **Update Repository Name** (if different)
   - Edit `vite.config.js` and change the `base` property:
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/your-actual-repo-name/', // Update this!
   })
   ```

4. **Access Your Site**
   - URL: `https://yourusername.github.io/gamified-learning-portal/`
   - May take a few minutes for first deployment

### Manual Deployment

For other hosting providers:

```bash
npm run build
# Upload the 'dist' folder to your web server
```

## ⚙️ Customization

### Adding New Courses

Edit `src/data/seed.js`:

```javascript
export const courses = [
  // ...existing courses,
  {
    id: "your-course-id",
    title: "Your Course Title", 
    description: "Course description...",
    difficulty: "Beginner", // or "Intermediate", "Advanced"
    tags: ["tag1", "tag2"],
    estimatedTime: "3 hours",
    lessons: [
      { id: "l1", title: "Lesson 1 Title" },
      // ...more lessons
    ],
    quiz: {
      questions: [
        {
          id: "q1",
          prompt: "Your question?",
          choices: ["Option A", "Option B", "Option C", "Option D"],
          correctIndex: 0 // 0-based index of correct answer
        }
        // ...more questions
      ]
    }
  }
];
```

### Modifying XP Rewards

Edit `src/state/gamification.js`:

```javascript
export const completeLesson = (courseId) => {
  // Change the XP amount here
  awardXP(10, 'Lesson completed'); // Change 10 to your preferred amount
};

export const completeQuiz = (courseId, score) => {
  // Change quiz XP and bonus amounts
  awardXP(50, 'Quiz completed'); // Base quiz XP
  
  if (score === 100) {
    awardXP(25, 'Perfect quiz score'); // Perfect score bonus
  }
};
```

### Adding New Badges

1. **Update seed data** (`src/data/seed.js`):
   ```javascript
   export const badges = [
     // ...existing badges,
     {
       id: "your-badge-id",
       name: "Badge Name",
       description: "Badge description",
       icon: "🎖️",
       requirement: "your_requirement"
     }
   ];
   ```

2. **Update badge logic** (`src/state/gamification.js`):
   ```javascript
   export const checkAndGrantBadges = () => {
     // ...existing logic,
     switch (badge.requirement) {
       // ...existing cases,
       case 'your_requirement':
         shouldGrant = /* your logic here */;
         break;
     }
   };
   ```

### Theming and Styling

The app uses Tailwind CSS with a custom color scheme defined in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: { 50: '#eff6ff', 500: '#3b82f6', /* ... */ },
      accent: { 50: '#fdf4ff', 500: '#a855f7', /* ... */ },
      // Customize these colors for your brand
    }
  }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)  
5. Open a Pull Request

### Development Guidelines

- Follow React best practices and hooks patterns
- Use Tailwind CSS for styling (avoid custom CSS when possible)
- Ensure accessibility with ARIA labels and keyboard navigation
- Test responsiveness on mobile devices
- Keep components small and focused on single responsibilities
- Use meaningful commit messages

## 🐛 Known Issues & Limitations

- **Data Persistence**: Uses localStorage only - data doesn't sync across devices
- **Browser Support**: Requires modern browsers with ES6+ support
- **Offline Support**: No offline functionality (could add PWA features)
- **Real-time Features**: No real-time updates or multiplayer features
- **Content Creation**: No admin panel for creating courses (requires code changes)

## 🔮 Future Enhancements

- [ ] **PWA Support**: Add offline capability and app-like experience
- [ ] **More Course Types**: Video lessons, interactive coding challenges
- [ ] **Social Features**: Friend systems, group challenges, discussion forums
- [ ] **Advanced Analytics**: Detailed learning analytics and progress insights
- [ ] **Content Management**: Admin interface for course creation
- [ ] **Export/Import**: User data backup and migration features
- [ ] **Themes**: Dark mode and customizable UI themes
- [ ] **Notifications**: Browser notifications for streak reminders
- [ ] **Advanced Gamification**: Seasons, tournaments, team competitions

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 LearnHub

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🙏 Credits & Acknowledgments

- **React Team**: For the amazing React library
- **Vite Team**: For the lightning-fast build tool  
- **Tailwind CSS**: For the utility-first CSS framework
- **Heroicons**: For beautiful, accessible icons (referenced in components)
- **Community**: All the open-source contributors that make projects like this possible

## 📞 Support & Contact

- **Issues**: [GitHub Issues](https://github.com/yourusername/gamified-learning-portal/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/gamified-learning-portal/discussions)
- **Email**: your.email@example.com (replace with your contact)

---

<div align="center">
  
**Built with ❤️ for lifelong learners everywhere**

[⭐ Star this repo](https://github.com/yourusername/gamified-learning-portal) • [🐛 Report Bug](https://github.com/yourusername/gamified-learning-portal/issues) • [💡 Request Feature](https://github.com/yourusername/gamified-learning-portal/issues)

</div>
