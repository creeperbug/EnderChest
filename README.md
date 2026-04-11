🌌 EnderChest — Contribution Guide

«⚡ Clean workflow • 🔐 Secure auth • 🌿 Branch-based development»

---

🧭 Overview

Welcome, contributor!
This project follows a safe and scalable workflow:

- 🌿 Feature branches (no direct push to "main")
- 🔐 Personal Access Tokens (PAT)
- 🔁 Pull Requests for merging

---

🚀 Getting Started

📩 1. Accept Invitation

- Check GitHub notifications/email
- Accept the collaborator invite

---

🔑 2. Setup Authentication (PAT)

«GitHub no longer supports password authentication»

Steps:

- Go to Settings → Developer Settings
- Open Personal Access Tokens
- Select Tokens (classic)
- Click Generate new token

✅ Required Scope:

repo

⚠️ Copy your token — you won’t see it again!

---

📥 3. Clone Repository

git clone https://github.com/creeperbug/EnderChest.git
cd EnderChest

---

👤 4. Configure Identity

git config user.name "YourUsername"
git config user.email "your-email@example.com"

---

🌿 5. Create Feature Branch

«❌ Never work directly on "main"»

git checkout -b feature/your-feature-name

🧪 Examples:

git checkout -b feature/login-system
git checkout -b fix/navbar-bug

---

✨ 6. Commit Changes

git add .
git commit -m "✨ Add: login authentication system"

---

🚀 7. Push Branch

git push -u origin feature/your-feature-name

🔐 Authentication:

- Username → your GitHub username
- Password → your PAT

---

🔁 8. Open Pull Request

- Go to repo on GitHub
- Click Compare & Pull Request
- Submit PR → "main"

---

🔄 9. Sync Latest Changes

git checkout main
git pull origin main

git checkout feature/your-feature-name
git merge main

---

💾 Save Token (Optional)

git config --global credential.helper store

---

⚡ Quick Workflow

git checkout -b feature/name
git add .
git commit -m "msg"
git push -u origin feature/name

---

📏 Rules

- ❌ No direct push to "main"
- ❌ Don’t share your PAT
- ✅ Use meaningful branch names
- ✅ Keep commits clean

---

🌟 Final Note

«“Good code is temporary, good workflow is forever.”»

🚀 Happy coding!
