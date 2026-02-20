# Job Board Application

A multi-page Job Board built with React featuring advanced filtering, sorting, pagination, and bookmarking.

## Overview

This Job Board Application allows users to browse, filter, sort, and bookmark jobs efficiently. 
It also includes an Application Tracker to manage saved job applications.
The app demonstrates modern React architecture with global state management and performance optimization.

## Features

- Multi-page routing using React Router
- Advanced filtering (skills, salary range, search)
- Sorting by date and salary
- Client-side pagination
- Grid/List view toggle
- Bookmark jobs with LocalStorage persistence
- Application Tracker page
- Global state management using Zustand
- Responsive design

## Tech Stack

- React (Vite)
- Zustand (Global State Management)
- SWR (Data Fetching)
- React Router (Routing)
- React Select (Multi-select filter)
- Docker (Containerization)
## Project Structure

src/
│── pages/
│── components/
│── store/
│── hooks/
│── App.jsx
│── main.jsx

## Run Locally

```bash
npm install
npm run dev
```
## Build
```bash
npm run build
npm run preview
```
## Docker
```bash
docker-compose up --build
```

## App runs at:

http://localhost:5173

## Author

Madhumitha Akula
GitHub: https://github.com/Akulamadhumitha/Build-a-job-Board-using-React