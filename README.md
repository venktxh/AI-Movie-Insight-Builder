# AI Movie Insight Builder 🎬🤖

An AI-powered web application that analyzes movie details and provides audience sentiment insights using modern web technologies and generative AI.

## 🚀 Features

* Search movies using **IMDb ID**
* Fetch movie details from **OMDb API**
* Display:

  * Movie Poster
  * Title
  * Release Year
  * IMDb Rating
  * Plot Summary
  * Cast List
* **AI-powered sentiment analysis**
* Audience insights and highlights generated using **Gemini API**
* Fallback sentiment system if AI quota is unavailable
* Clean **responsive UI with Tailwind CSS**
* Popular movie quick-access buttons for easy testing

---
## ⚠️ Notes / Assumptions

* The application integrates with the **Google Gemini API** for generating audience sentiment insights.
* The current API key used during development may not have sufficient free-tier quota for `generateContent`.
* To ensure the application remains stable and functional, a **fallback sentiment response system** has been implemented.
* If a valid Gemini API key with available quota is provided, the application will automatically generate **real AI-based insights** instead of the fallback response.
* This approach ensures the app can still be tested and demonstrated even when AI API limits are reached.


## 🛠 Tech Stack

Frontend

* Next.js
* React
* Tailwind CSS

Backend

* Next.js API Routes

APIs

* OMDb API (movie data)
* Gemini API (AI sentiment analysis)

---

## 📂 Project Structure

src
├── app
│   ├── api
│   │   ├── movie
│   │   └── sentiment
│   ├── page.tsx
│   └── layout.tsx
│
├── components
│   ├── SearchBar.tsx
│   ├── MovieCard.tsx
│   ├── CastList.tsx
│   └── SentimentCard.tsx

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git

cd ai-movie-insight

### 2️⃣ Install dependencies

npm install

### 3️⃣ Create environment file

Create a `.env.local` file in the root directory and add:

OMDB_API_KEY=your_omdb_key
GEMINI_API_KEY=your_gemini_key

### 4️⃣ Run the development server

npm run dev

Open:

http://localhost:3000

---

## 🧠 AI Sentiment Analysis

The application uses **Gemini AI** to analyze the movie plot and generate:

* Audience sentiment summary
* Sentiment classification
  (positive / mixed / negative)
* Key audience insight highlights

### Fallback System

If Gemini API quota is unavailable, the application automatically returns a fallback sentiment response to ensure the system remains functional.

Providing a valid API key with available quota will enable real AI-generated insights.

---

## 🌐 Deployment

This project can be deployed easily using **Vercel**.

Steps:

1. Push the repository to GitHub
2. Import the project into Vercel
3. Add environment variables:

   * OMDB_API_KEY
   * GEMINI_API_KEY

---

## 💡 Future Improvements

* Review sentiment from real user reviews
* Sentiment visualization charts
* Movie recommendation system
* Actor profile images
* Improved AI prompt engineering

---


## 👨‍💻 Author

S. Venkateswara Reddy
Computer Science Student | Full Stack Developer
