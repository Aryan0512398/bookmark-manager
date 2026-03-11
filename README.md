# Bookmark Manager

A full-stack Bookmark Manager application built using React, Node.js, and Express that allows users to organize, search, and manage bookmarks efficiently.

---

## Features

### Core Features
- Add bookmarks (title, URL, description, category)
- Edit bookmarks
- Delete bookmarks
- Search bookmarks
- Filter bookmarks by category
- Responsive UI

### Bonus Features Implemented
- Favicon fetching for bookmarks
- Drag-and-drop bookmark reordering
- Import bookmarks from JSON
- Export bookmarks to JSON
- Bookmark visit tracking
- Keyboard shortcuts

---

## Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js

### Data Storage
- JSON file based storage

---

## Project Structure

```
bookmark-manager
│
├── client        # React frontend
│
├── server        # Node.js backend
│
└── README.md
```

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/Aryan0512398/bookmark-manager
cd bookmark-manager
```

---

## Run Backend

```bash
cd server
npm install
npm run dev
```

Backend will run on:

```
http://localhost:5000
```

---

## Run Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## API Endpoints

### Bookmarks

```
GET    /api/bookmarks
POST   /api/bookmarks
PUT    /api/bookmarks/:id
DELETE /api/bookmarks/:id
POST   /api/bookmarks/click/:id
```

### Categories

```
GET  /api/categories
POST /api/categories
```

---

## Keyboard Shortcuts

| Shortcut | Action |
|--------|--------|
| Ctrl + Enter | Focus Add Bookmark |
| Ctrl + / | Focus Search |

---

## Time Spent

Approximately **3-4 hours** were spent building this project including:

- Backend API development
- React UI implementation
- Drag-and-drop functionality
- Import/export feature
- UI improvements

---

## What I Would Improve

If given more time, I would add:

- Bookmark tags in addition to categories
- Bookmark preview thumbnails
- User authentication
- Cloud database (MongoDB/PostgreSQL)
- Bookmark sharing
- Deployment with live demo

---

## Screenshots


Example:

```
<img width="1917" height="1079" alt="image" src="https://github.com/user-attachments/assets/9f35d5ae-f2bd-4c89-b2ab-3354b10141bf" />
<img width="1918" height="1079" alt="image" src="https://github.com/user-attachments/assets/319526a6-bc14-4b53-acf4-65011471a98c" />


https://github.com/user-attachments/assets/2b991ec4-5ef2-47c3-8da0-dd63e72d5f19


```

---


## Submission

This repository contains:

- Full source code
- README with setup instructions
  
