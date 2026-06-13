# AI Event Concierge

A full-stack web application that helps users find suitable venues for corporate events using AI. Users can describe their event in natural language, and the application generates a venue recommendation with details such as location, estimated cost, and why the venue is a good fit.

## Features

* AI-generated venue recommendations using Gemini API
* Stores search history in MongoDB
* Previous searches remain visible after refresh
* Simple and responsive user interface

## Tech Stack

* React
* Tailwind CSS
* Node.js
* Express.js
* MongoDB
* Gemini API

## Setup

1. Clone the repository

```bash
git clone <repository-url>
```

2. Install dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

3. Create a `.env` file in the backend folder

```env
MONGODB_URI=your_mongodb_uri
GEMINI_API_KEY=your_api_key
```

4. Run the project

```bash
# Backend
npm run dev

# Frontend
npm run dev
```

## Live Demo

Frontend: https://technical-assignment-rosy.vercel.app

Backend:  https://technicalassignment.onrender.com

## Author

Mohd Anas Ali
