# How to Upload This Project to GitHub

Since Git isn't available in your terminal, here are manual steps to upload your project to your GitHub repository:

## Option 1: Using GitHub Web Interface (Easiest)

1. Go to your repository: https://github.com/Johnnyparadisein/ALTBFF
2. Click on "uploading an existing file" or the "Add file" button → "Upload files"
3. Drag and drop or select these files:
   - `index.html`
   - `print-styles.css`
   - `generate-pdf.js`
   - `package.json`
   - `README.md`
   - `.gitignore`
   - All folders: `Digital AI Reviewer/`, `FB posts/`, `Video Example/`
4. Add a commit message like "Initial commit - ALTA x Buff Labs offer page"
5. Click "Commit changes"

## Option 2: Using Git Bash or Command Line

If you have Git installed:

```bash
# Initialize repository
git init

# Add remote repository
git remote add origin https://github.com/Johnnyparadisein/ALTBFF.git

# Add all files
git add .

# Commit files
git commit -m "Initial commit - ALTA x Buff Labs offer page"

# Push to GitHub
git branch -M main
git push -u origin main
```

## Option 3: Using GitHub Desktop

1. Download GitHub Desktop from https://desktop.github.com/
2. Sign in with your GitHub account
3. Click "Add" → "Add Existing Repository"
4. Browse to your project folder: C:\Users\GEN-PC\Downloads\Alta Offer
5. If it says "This directory does not appear to be a Git repository", click "Create a Repository"
6. Fill in the repository name as "ALTBFF"
7. Click "Create Repository"
8. Click "Publish repository" and make sure to select your GitHub account
9. Uncheck "Keep this code private" if you want it public
10. Click "Publish Repository"

## Files in This Project

- `index.html` - Main offer page design
- `print-styles.css` - Print-specific styles
- `generate-pdf.js` - Script to generate PDFs
- `package.json` - Node.js dependencies
- `README.md` - Project documentation
- `.gitignore` - Git ignore file
- `Digital AI Reviewer/` - AI reviewer assets and videos
- `FB posts/` - Facebook post examples
- `Video Example/` - Video content examples

## Repository URL
https://github.com/Johnnyparadisein/ALTBFF
