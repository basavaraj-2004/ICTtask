# Quick Start Customization Guide

## 🎯 Personalize Your Portfolio in 5 Minutes

Follow these steps to quickly customize the portfolio with your own information.

---

## Step 1: Update Personal Information

### Home Page (`src/pages/Home.js`)
```javascript
// Line ~8: Change your name and title
<h1 className="hero-title">
  Hi, I'm <span className="name-highlight">YOUR NAME HERE</span>
</h1>
<p className="hero-subtitle">Your Title | Your Subtitle</p>

// Line ~11: Update introduction
<p className="hero-description">
  Your professional introduction here...
</p>
```

---

## Step 2: Update About Page

### About Page (`src/pages/About.js`)
```javascript
// Line ~17: Update education
<h4>Your University Degree Name</h4>
<p className="institution">Your University Name</p>
<p className="year">Your graduation year</p>
<p className="details">Your CGPA and specialization</p>

// Line ~23: Update career objective
<p>Your career goals and aspirations here...</p>

// Line ~29: Update technologies
<li>Technology 1</li>
<li>Technology 2</li>
// Add more technologies...
```

---

## Step 3: Update Projects

### Projects Page (`src/pages/Projects.js`)
```javascript
// Modify the projects array (lines ~6-62):
const projects = [
  {
    id: 1,
    title: 'Your Project Title',
    description: 'Project description here',
    techStack: ['React', 'Node.js', 'MongoDB'],
    githubLink: 'https://github.com/yourprofile/project',
    liveLink: 'https://your-project-url.com',
  },
  // Add more projects...
];
```

---

## Step 4: Update Skills

### Skills Page (`src/pages/Skills.js`)
```javascript
// Modify skill levels (lines ~6-58):
const skillCategories = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Your Skill', level: 85 },
      // Change values from 0-100
    ],
  },
  // Modify other categories...
];
```

---

## Step 5: Update Resume

### Resume Page (`src/pages/Resume.js`)
```javascript
// Line ~15: Update header info
<h2>Your Name</h2>
<p className="resume-subtitle">Your Title | Your Subtitle</p>

// Lines ~18-21: Update contact info
<span>📧 your.email@example.com</span>
<span>📱 +1 (XXX) XXX-XXXX</span>
<span>📍 Your City, Country</span>

// Line ~28: Update professional summary
<p>Your professional summary here...</p>

// Lines ~31-70: Update experience and education
// Replace with your actual work experience

// Lines ~72-85: Update skills
// Update with your actual technical skills
```

---

## Step 6: Update Contact Information

### Contact Page (`src/pages/Contact.js`)
```javascript
// Line ~92: Update email link
<a href="mailto:your.email@example.com">your.email@example.com</a>

// Line ~100: Update phone
<a href="tel:+1234567890">+1 (XXX) XXX-XXXX</a>

// Line ~107: Update location
<p>Your City, Country</p>

// Lines ~117-139: Update social media links
<a href="https://github.com/yourprofile">GitHub</a>
<a href="https://linkedin.com/in/yourprofile">LinkedIn</a>
<a href="https://twitter.com/yourprofile">Twitter</a>
```

---

## Bonus: Change Theme Colors

### Global Colors (`src/styles/global.css`)
```css
/* Change the default primary color */
:root[data-theme='blue'] {
  --primary-color: #3b82f6;    /* Change this hex code */
  --secondary-color: #8b5cf6;  /* Or this one */
}

/* Light mode backgrounds */
:root {
  --bg-primary: #ffffff;       /* Light mode background */
  --text-primary: #212529;     /* Light mode text */
}

/* Dark mode overrides */
:root.dark-mode {
  --bg-primary: #0f172a;       /* Dark mode background */
  --text-primary: #f1f5f9;     /* Dark mode text */
}
```

---

## Files Summary for Quick Reference

| File | Content | Customization Priority |
|------|---------|------------------------|
| `src/pages/Home.js` | Name, title, intro | 🔴 High |
| `src/pages/About.js` | Education, goals | 🔴 High |
| `src/pages/Projects.js` | Your projects | 🔴 High |
| `src/pages/Skills.js` | Technical skills | 🟡 Medium |
| `src/pages/Resume.js` | Work experience | 🔴 High |
| `src/pages/Contact.js` | Contact details | 🔴 High |
| `src/styles/global.css` | Theme colors | 🟢 Low |

---

## Testing Your Changes

1. **Save the file** (Auto-reload in dev server)
2. **Check localhost:3000** in browser
3. **Verify changes** appear correctly
4. **Test responsive** by resizing window
5. **Toggle dark mode** to verify theme works

---

## Deployment Checklist

Before deploying, verify:

- [ ] All personal information updated
- [ ] All projects added with correct links
- [ ] Social media links point to your profiles
- [ ] Skills and experience accurately reflect yours
- [ ] Contact information is current
- [ ] No broken links or missing data
- [ ] Responsive design looks good on mobile
- [ ] Dark mode works properly
- [ ] Build passes: `npm run build`

---

## Common Customizations

### Add a New Project
```javascript
// In src/pages/Projects.js, add to projects array:
{
  id: 7,
  title: 'Your New Project',
  description: 'Describe what this project does',
  techStack: ['Tech1', 'Tech2', 'Tech3'],
  githubLink: 'https://github.com/yourprofile/project-name',
  liveLink: 'https://project-demo.com', // or empty string ''
}
```

### Add a New Skill Category
```javascript
// In src/pages/Skills.js, add to skillCategories array:
{
  category: 'Mobile Development',
  skills: [
    { name: 'React Native', level: 75 },
    { name: 'Flutter', level: 60 },
  ],
}
```

### Change Theme Color
Go to **Settings page** in your portfolio and select a new color! No code needed.

---

## Tips & Tricks

✨ **Best Practices:**
1. Use real project links and descriptions
2. Keep skill levels (0-100) realistic
3. Update contact info before deployment
4. Test all links before going live
5. Use your actual social media URLs
6. Keep descriptions concise and professional

💡 **Pro Tips:**
- Use GitHub README links for live demo if no hosted version
- Add years to experience entries for clarity
- Use consistent formatting for all dates
- Match your portfolio theme with your brand colors
- Add profile image in About section (edit CSS to add)

🚀 **Next Steps After Customization:**
1. Build the project: `npm run build`
2. Test the build locally: `serve -s build`
3. Deploy to your hosting service
4. Share your portfolio URL!

---

## Need More Help?

Refer to these files for detailed documentation:
- `README.md` - Full documentation
- `FEATURES.md` - Complete feature list
- `src/App.js` - Routing structure
- `src/ThemeContext.js` - Theme management

---

## Example: Complete Profile Update

Here's what a complete update might look like:

```javascript
// Home.js
<span className="name-highlight">John Doe</span>
<p className="hero-subtitle">Full Stack Developer | AI & ML Enthusiast</p>

// About.js
<h4>B.Tech in Computer Science</h4>
<p className="institution">XYZ University</p>
<p className="year">2024</p>

// Projects.js
title: 'E-Commerce Platform'
techStack: ['React', 'Node.js', 'MongoDB', 'Stripe']
githubLink: 'https://github.com/johndoe/ecommerce'
liveLink: 'https://johndoe-shop.com'

// Contact.js
<a href="mailto:john@example.com">john@example.com</a>
<a href="https://github.com/johndoe">GitHub</a>
```

---

Happy customizing! 🎉
