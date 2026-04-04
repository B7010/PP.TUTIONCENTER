# 🏫 Prameena Tution Center — Deploy Guide

## Files in this project

| File | Purpose |
|------|---------|
| `index.html` | Landing page — portal selection |
| `teacher.html` | Teacher login / register |
| `student.html` | Student login |
| `teacherdashboard.html` | Full teacher dashboard (students, marks, attendance, admin) |
| `studentviewpage.html` | Student personal dashboard (profile, marks, attendance, fees) |
| `app.js` | Teacher login/register logic |
| `firebase-config.js` | Shared Firebase config (single source of truth) |
| `style.css` | Global styles |
| `firestore.rules` | Firestore security rules |
| `firestore.indexes.json` | Required Firestore indexes |
| `firebase.json` | Firebase Hosting + Firestore config |
| `.firebaserc` | Project alias |

---

## 🚀 Deploy to Firebase Hosting (step by step)

### 1. Install Firebase CLI
```bash
npm install -g firebase-tools
```

### 2. Login to Firebase
```bash
firebase login
```

### 3. Put all files in one folder
Make sure all the files above are in the **same folder**.

### 4. Deploy everything
```bash
cd your-folder
firebase deploy
```

This deploys:
- ✅ The website (Firebase Hosting)
- ✅ Firestore security rules
- ✅ Firestore indexes (needed for studentId queries)

---

## 🔑 First-Time Setup

1. Open your deployed site URL
2. Click **Teacher Portal**
3. Click **Request Access (Register)**
4. Enter your email and a strong password
5. The **first account ever registered becomes Master Admin automatically**
6. You'll be redirected to the dashboard — start adding students!

---

## 📋 How data links together

```
students (collection)
  └── doc ID  ←──────────────────────────────────┐
       name, dob, className, phone, feesPaid...   │
                                                   │
marks (collection)                                 │
  └── studentId ──────────────────────────────────┘
       studentName, examName, subject, score...    │
                                                   │
attendance (collection)                            │
  └── studentId ──────────────────────────────────┘
       date, status, session, remark...
```

The student logs in with Name + DOB → their **Firestore doc ID** is saved in localStorage → marks and attendance are queried by that doc ID. This means names never need to match exactly between teacher and student views.

---

## ⚠️ Important Notes

- **Old marks/attendance records** (saved before this version) won't have `studentId` and won't show on the student view. Re-enter them from the teacher dashboard.
- The student login stores the doc ID in `localStorage` — clearing browser data logs the student out.
- Firebase Hosting serves over HTTPS automatically — required for Firebase Auth to work.
