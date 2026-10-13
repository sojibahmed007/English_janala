# English জানালা 🪟 (English Janala)

> **ইংরেজি শিখুন সহজে, নির্ভুল উচ্চারণে এবং আত্মবিশ্বাসের সাথে।**  
> An interactive, modern, and engaging vocabulary learning web application tailored for Bengali speakers to master English words with accurate native pronunciation, contextual examples, and smart bookmarking.

![English Janala Preview](./assets/hero-student.png)

---

## 🌟 Key Features

### 1. 📚 Dynamic Lessons (লেসনভিত্তিক শব্দভাণ্ডার)
- **7 Curated Lessons:** Covering everyday conversational words, daily life routines, travel & directions, career & ambition, emotional vocabulary, challenge levels, and advanced mastery.
- **Dynamic Lesson Switching:** Interactive lesson buttons with smooth active highlighting and glowing indicators.
- **Empty State Handling:** Gracefully displays the requirement-specified error illustration (`assets/alert-error.png`) and next-lesson prompt if a lesson has no entries.

### 2. 🔊 Native Speech Pronunciation (সঠিক ইংরেজি উচ্চারণ)
- Integrated with the modern browser **Web Speech API (`SpeechSynthesisUtterance`)**.
- Click the speaker button on any word card, modal, or saved list to hear clear American English (`en-US`) pronunciation.
- Subtle speaker pulsing animation during audio playback.

### 3. 🔍 Instant Search & Difficulty Filters (অনুসন্ধান ও ফিল্টারিং)
- **Live Search:** Search by English word, pronunciation, or Bengali meaning.
- **Difficulty Filtering:** Filter words instantly by **Easy (সহজ)**, **Medium (মধ্যম)**, or **Hard (কঠিন)**.

### 4. 📖 Word Details Modal (শব্দের বিস্তারিত তথ্য)
- Accessible HTML5 `<dialog>` modal with backdrop blur.
- Shows:
  - Part of speech & difficulty badge
  - Accurate Bengali phonetic pronunciation
  - Nuanced Bengali meaning
  - Real-world example sentence
  - Interactive clickable synonyms (listen to synonyms with a single click!)
  - "Complete Learning" button to mark progress.

### 5. ❤️ Saved Words Drawer (বুকমার্ক ও ফেভারিট)
- Heart icon on every card to save favorite words.
- Slide-over off-canvas drawer with real-time counter.
- Persisted locally using `localStorage`.

### 6. 🎴 3D Flashcard Practice Mode (ফ্ল্যাশকার্ড অনুশীলন)
- Test your memory with interactive 3D flip flashcards.
- Front shows English word & audio; back shows Bengali meaning & sentence.
- Navigation controls (Previous, Flip, Next).

### 7. ❓ Programming & Platform FAQ (সাধারণ জিজ্ঞাসা ও উত্তর)
- Modern accordion with clear explanations for:
  - `var` vs `let` vs `const`
  - `map()` vs `forEach()` vs `filter()`
  - Arrow Functions vs Regular Functions
  - Closures and Promises
  - Voice pronunciation and offline bookmarking guide

### 8. 👤 Personalized User Experience
- Enter your name on the hero banner to personalize the dashboard.
- Live progress tracker showing completed words percentage per lesson.

---

## 🛠️ Built With

- **HTML5:** Semantic architecture with native accessible `<dialog>` modals
- **Tailwind CSS:** Modern utility-first styling with custom palette and micro-interactions
- **Custom CSS:** Smooth transitions, 3D flip card animations, and Bengali font formatting
- **Vanilla JavaScript (ES6+):** Pure, modular, framework-free JS
- **Google Fonts:**
  - [Hind Siliguri](https://fonts.google.com/specimen/Hind+Siliguri) (Bengali)
  - [Poppins](https://fonts.google.com/specimen/Poppins) (English)
- **Font Awesome 6:** Vector icons
- **Browser APIs:** SpeechSynthesis API & LocalStorage API

---

## ⚡ API Architecture & Offline Resilience

The application connects to the educational endpoints:
- **All Levels:** `https://openapi.programming-hero.com/api/levels/all`
- **Words by Level:** `https://openapi.programming-hero.com/api/level/{id}`
- **Word Details:** `https://openapi.programming-hero.com/api/word/{id}`
- **Search / All Words:** `https://openapi.programming-hero.com/api/words/all`

> 🛡️ **Offline & 404 Fallback:** If the remote API server is down or returns 404, the application automatically switches to its high-quality built-in dataset covering all lessons. This ensures 100% uptime and an uninterrupted testing experience!

---

## 🚀 How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/sojibahmed007/English_janala.git
   ```
2. Navigate to the project directory:
   ```bash
   cd English_janala
   ```
3. Open `index.html` in your browser:
   - Double click `index.html` or
   - Use VS Code Live Server / Python HTTP Server:
     ```bash
     python -m http.server 3000
     ```
   - Visit `http://localhost:3000`

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
