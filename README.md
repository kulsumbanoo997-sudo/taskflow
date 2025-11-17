# TaskFlow - Modern Task Manager

A beautiful, modern task management application built with vanilla HTML, CSS, and JavaScript. Perfect for showcasing your front-end development skills in your portfolio.

![TaskFlow](https://img.shields.io/badge/Status-Live-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ Features

- **Add Tasks**: Create new tasks with priority levels (Low, Medium, High)
- **Edit Tasks**: Click the edit button to modify existing tasks inline
- **Delete Tasks**: Remove tasks you no longer need
- **Mark Complete**: Toggle task completion status with a single click
- **Filter Tasks**: View all, pending, or completed tasks
- **Statistics Dashboard**: Real-time stats showing total, completed, and pending tasks
- **Dark/Light Mode**: Toggle between themes with smooth transitions
- **Local Storage**: All tasks are automatically saved to your browser
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations**: Beautiful UI transitions and hover effects

## 🚀 Getting Started

### Prerequisites

No dependencies required! This is a pure vanilla JavaScript project.

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start managing your tasks!

Alternatively, you can serve it using a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

## 🎨 Design Features

- **Modern UI**: Clean, minimalist design with gradient accents
- **Smooth Animations**: CSS transitions and keyframe animations
- **Color-coded Priorities**: Visual indicators for task priority levels
- **Interactive Elements**: Hover effects and smooth state transitions
- **Accessibility**: Semantic HTML and ARIA labels

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables, flexbox, and animations
- **Vanilla JavaScript**: No frameworks, pure ES6+ JavaScript
- **Local Storage API**: Persistent data storage
- **Google Fonts**: Inter font family for typography

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎯 Project Structure

```
project/
│
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
├── script.js       # Application logic and functionality
└── README.md       # Project documentation
```

## 💡 Key Features Explained

### Task Management
- Add tasks with different priority levels
- Edit tasks inline by clicking the edit button
- Delete tasks with confirmation
- Mark tasks as complete/incomplete

### Filtering System
- **All**: Shows all tasks regardless of status
- **Pending**: Shows only incomplete tasks
- **Completed**: Shows only completed tasks

### Theme System
- Toggle between light and dark modes
- Theme preference is saved in local storage
- Smooth transitions between themes

### Data Persistence
- All tasks are automatically saved to browser's local storage
- Data persists across browser sessions
- No backend required

## 🎨 Customization

You can easily customize the app by modifying CSS variables in `styles.css`:

```css
:root {
    --accent: #6366f1;        /* Primary accent color */
    --success: #10b981;       /* Success/complete color */
    --warning: #f59e0b;       /* Medium priority color */
    --danger: #ef4444;        /* High priority color */
}
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your portfolio. If you make improvements, pull requests are welcome!

## 📧 Contact

This is a portfolio project. Feel free to use it as inspiration for your own projects!

---

**Built with ❤️ using vanilla JavaScript**

