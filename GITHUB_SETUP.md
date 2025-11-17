# How to Add This Project to GitHub

Follow these steps to upload your TaskFlow project to GitHub:

## Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `taskflow` (or any name you prefer)
   - **Description**: "Modern task management application built with vanilla JavaScript"
   - Choose **Public** or **Private**
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

## Step 2: Initialize Git in Your Project

Open PowerShell or Command Prompt in your project folder and run:

```bash
# Navigate to your project folder (if not already there)
cd "C:\Users\reyaz\OneDrive\Desktop\project"

# Initialize git repository
git init

# Add all files
git add .

# Create your first commit
git commit -m "Initial commit: TaskFlow task manager app"
```

## Step 3: Connect to GitHub and Push

After creating the repository on GitHub, you'll see instructions. Use these commands:

```bash
# Add GitHub repository as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/taskflow.git

# Rename branch to main (if needed)
git branch -M main

# Push your code to GitHub
git push -u origin main
```

## Alternative: Using GitHub Desktop

If you prefer a GUI:

1. Download [GitHub Desktop](https://desktop.github.com/)
2. Install and sign in with your GitHub account
3. Click **File → Add Local Repository**
4. Select your project folder
5. Click **Publish repository** button
6. Choose name and visibility, then click **Publish**

## Step 4: (Optional) Enable GitHub Pages

To host your app for free on GitHub:

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll to **Pages** section
4. Under **Source**, select **main** branch
5. Click **Save**
6. Your site will be live at: `https://YOUR_USERNAME.github.io/taskflow/`

## Quick Command Reference

```bash
# Check status
git status

# Add files
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push

# Pull latest changes
git pull
```

## Troubleshooting

**If you get authentication errors:**
- GitHub now requires a Personal Access Token instead of password
- Go to: Settings → Developer settings → Personal access tokens → Generate new token
- Use the token as your password when pushing

**If you need to update your repository:**
```bash
git add .
git commit -m "Update: description of changes"
git push
```

---

That's it! Your project is now on GitHub and ready to share! 🚀

