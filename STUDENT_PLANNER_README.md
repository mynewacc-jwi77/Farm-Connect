# Student Pomodoro Planner App

A comprehensive study management application built with React, TypeScript, and Vite. This app helps students maximize productivity using the Pomodoro technique, daily planning, and a reward tracking system.

## Features

### 1. Pomodoro Cycle Tracker

**25 min study + 5 min break × 4 rounds, then a 15-30 min long break**

- **Interactive Timer**: Large, easy-to-read countdown display
- **Automatic Progression**: Timer automatically transitions between study and break sessions
- **Visual Progress**: Progress bar showing completion percentage of current session
- **Session Tracking**: Complete table tracking all 4 rounds with:
  - Study start/end times
  - Break start/end times
  - Personal notes for each round
  - Completion status badges
- **Controls**: Play, Pause, and Reset buttons for full control
- **Notifications**: Toast notifications when sessions complete
- **Long Break**: 15-30 minute break after completing all 4 rounds
- **Persistent Data**: All session data saved to localStorage

### 2. Daily Planner

**Organize your day with time blocks and track your progress**

- **Pre-populated Template**: Includes common daily activities from wake-up to bedtime
- **Custom Time Blocks**: Add your own activities with:
  - Time block (e.g., 08:00-10:00)
  - Activity name
  - Goal/Focus area
  - Personal notes
- **Status Tracking**: Three states for each task:
  - Pending (default)
  - In Progress
  - Completed
- **Visual Status Badges**: Color-coded badges for quick status recognition
- **Editable Fields**: Click to edit activity, goal, and notes directly in the table
- **Progress Summary**: Dashboard showing:
  - Number of completed tasks
  - Tasks in progress
  - Pending tasks
- **Task Management**: Add or delete tasks as needed
- **Persistent Storage**: All tasks saved to localStorage

### 3. Anime/Movie Tracker with Study-to-Reward Ratio

**Maintain a healthy balance between study and entertainment**

- **Entry Management**: Log your daily study and reward time
- **Automatic Ratio Calculation**: Calculates study-to-reward ratio (e.g., 3:1)
- **Color-Coded Feedback**:
  - Green: 3:1 or higher (Excellent balance)
  - Yellow: 2:1 to 3:1 (Good balance)
  - Red: Below 2:1 (Needs improvement)
- **Comprehensive Tracking**:
  - Date
  - Study hours
  - Reward time (anime/movie watching)
  - Title watched
  - Personal notes
- **Statistics Dashboard**:
  - Total study hours
  - Total reward time
  - Average ratio across all entries
  - Total number of entries
- **Ratio Guide**: Built-in reference for optimal balance
- **Smart Feedback**: Toast notifications with suggestions based on your ratio
- **Data Persistence**: All entries saved to localStorage

## Technology Stack

- **React 18.3.1**: Modern React with hooks
- **TypeScript**: Type-safe code
- **Vite**: Fast development server and build tool
- **Tailwind CSS**: Utility-first styling
- **shadcn/ui**: Beautiful, accessible UI components
- **Lucide Icons**: Modern icon library
- **React Router**: Client-side routing
- **localStorage**: Persistent data storage

## Installation & Setup

1. **Install Dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Access the App**:
   - Local: http://localhost:8081/
   - Navigate to: `/student-planner`

## Usage Guide

### Getting Started with Pomodoro

1. Navigate to the Pomodoro Timer tab
2. Click "Start" to begin your first 25-minute study session
3. Use "Pause" if you need to take an emergency break
4. Add notes to each round to track what you studied
5. After 4 rounds, enjoy your long break (15-30 minutes)
6. Click "Reset" to start a new cycle

### Planning Your Day

1. Navigate to the Daily Planner tab
2. Review the pre-populated schedule and customize as needed
3. Click "Add Task" to create new time blocks
4. Update the Goal/Focus Area for study blocks
5. Mark tasks as "In Progress" or "Completed" as you work through your day
6. Add notes to track your progress and insights

### Tracking Your Balance

1. Navigate to the Media Tracker tab
2. Fill in the form at the top:
   - Date (defaults to today)
   - Study Hours (e.g., 6)
   - Reward Time (e.g., 2)
   - Title Watched (e.g., "Naruto Ep. 220")
   - Notes (optional)
3. Click "Add Entry"
4. Review your ratio and adjust tomorrow's schedule accordingly
5. Check the Statistics dashboard to see your overall trends

## Best Practices

### Pomodoro Technique
- Find a quiet, distraction-free environment
- Turn off notifications during study sessions
- Use break time to physically move away from your desk
- Stay hydrated during breaks
- Don't skip breaks - they're essential for retention

### Daily Planning
- Plan your day the night before
- Schedule challenging tasks during your peak energy hours
- Include buffer time for unexpected tasks
- Review and adjust your plan at the end of each day
- Celebrate completed tasks

### Study-Reward Balance
- Aim for a 3:1 ratio for optimal balance
- Use entertainment as a reward, not a distraction
- Be honest about your study hours (quality over quantity)
- Adjust your ratio based on exam schedules
- Don't feel guilty about rewards - they're part of the system

## Features Implementation Details

### Data Persistence
All data is stored in localStorage with separate keys:
- `pomodoroRounds`: Pomodoro session data
- `dailyTasks`: Daily planner tasks
- `mediaEntries`: Media tracker entries

### Responsive Design
The app is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

### Accessibility
- Color-coded status indicators
- Clear, readable fonts
- High-contrast UI elements
- Keyboard navigation support

## Future Enhancements

Potential features for future versions:
- Cloud sync across devices
- Weekly and monthly analytics
- Study streak tracking
- Customizable Pomodoro durations
- Calendar integration
- Export data to CSV/PDF
- Study buddy collaboration
- Achievement badges
- Dark/Light theme toggle

## Support

For issues or feature requests, please check the main project documentation.

## License

Built for educational purposes as part of the Farmer Connect platform.

---

**Happy Studying!** Remember: Consistency is more important than intensity. Use this tool daily to build better study habits.
