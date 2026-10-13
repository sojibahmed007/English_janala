/**
 * English জানালা (English Janala) - Modern Interactive Frontend
 * Feature-rich vocabulary learning application with API integration & offline fallback
 */

// ==========================================
// 1. DATA REPOSITORY & OFFLINE FALLBACK
// ==========================================

const fallbackLessons = [
    { level_no: 1, lessonName: "Greetings & Basics", banglaTitle: "প্রাথমিক সম্ভাষণ ও পরিচিতি" },
    { level_no: 2, lessonName: "Daily Life & Routines", banglaTitle: "দৈনন্দিন অভ্যাস ও জীবনধারা" },
    { level_no: 3, lessonName: "Travel & Places", banglaTitle: "ভ্রমণ ও পথনির্দেশনা" },
    { level_no: 4, lessonName: "Career & Ambition", banglaTitle: "কর্মজীবন ও লক্ষ্য" },
    { level_no: 5, lessonName: "Mindset & Emotions", banglaTitle: "অনুভূতি ও মনস্তত্ত্ব" },
    { level_no: 6, lessonName: "Challenge & Bonus", banglaTitle: "চ্যালেঞ্জিং লেভেল (Empty Demo)" },
    { level_no: 7, lessonName: "Advanced Mastery", banglaTitle: "উচ্চতর শব্দভাণ্ডার" }
];

const fallbackWords = [
    // --- LESSON 1 ---
    {
        id: 1,
        level_no: 1,
        word: "Hello",
        pronunciation: "হ্যালো",
        meaning: "ওহে / নমস্কার",
        part_of_speech: "Interjection",
        difficulty: "Easy",
        sentence: "Hello! Welcome to our English learning platform.",
        synonyms: ["Hi", "Greetings", "Salutations"]
    },
    {
        id: 2,
        level_no: 1,
        word: "Welcome",
        pronunciation: "ওয়েলকাম",
        meaning: "স্বাগত জানানো",
        part_of_speech: "Verb",
        difficulty: "Easy",
        sentence: "We warmly welcome all new students to the class.",
        synonyms: ["Greet", "Receive", "Embrace"]
    },
    {
        id: 3,
        level_no: 1,
        word: "Gratitude",
        pronunciation: "গ্র্যাটিটিউড",
        meaning: "কৃতজ্ঞতা",
        part_of_speech: "Noun",
        difficulty: "Medium",
        sentence: "She expressed heartfelt gratitude to her teachers.",
        synonyms: ["Thankfulness", "Appreciation", "Gratefulness"]
    },
    {
        id: 4,
        level_no: 1,
        word: "Sincere",
        pronunciation: "সিনসিয়ার",
        meaning: "আন্তরিক / অকপট",
        part_of_speech: "Adjective",
        difficulty: "Easy",
        sentence: "Please accept our sincere congratulations on your success.",
        synonyms: ["Genuine", "Honest", "Heartfelt"]
    },
    {
        id: 5,
        level_no: 1,
        word: "Amicable",
        pronunciation: "অ্যামিকেবল",
        meaning: "সৌহার্দ্যপূর্ণ / বন্ধুত্বপূর্ণ",
        part_of_speech: "Adjective",
        difficulty: "Medium",
        sentence: "Both parties reached an amicable settlement peacefully.",
        synonyms: ["Friendly", "Cordial", "Harmonious"]
    },
    {
        id: 6,
        level_no: 1,
        word: "Diligent",
        pronunciation: "ডিলিজেন্ট",
        meaning: "পরিশ্রমী / যত্নবান",
        part_of_speech: "Adjective",
        difficulty: "Medium",
        sentence: "A diligent student consistently achieves great milestones.",
        synonyms: ["Hardworking", "Assiduous", "Industrious"]
    },

    // --- LESSON 2 ---
    {
        id: 7,
        level_no: 2,
        word: "Punctual",
        pronunciation: "পাঙ্কচুয়াল",
        meaning: "সময়নিষ্ঠ / সময়ানুবর্তী",
        part_of_speech: "Adjective",
        difficulty: "Easy",
        sentence: "Being punctual shows great discipline and respect.",
        synonyms: ["Timely", "Prompt", "On-time"]
    },
    {
        id: 8,
        level_no: 2,
        word: "Leisure",
        pronunciation: "লেজার",
        meaning: "অবসর / অবকাশ",
        part_of_speech: "Noun",
        difficulty: "Easy",
        sentence: "He enjoys reading novels during his weekend leisure time.",
        synonyms: ["Free time", "Recreation", "Relaxation"]
    },
    {
        id: 9,
        level_no: 2,
        word: "Routine",
        pronunciation: "রুটিন",
        meaning: "প্রাত্যহিক কাজের ধারা",
        part_of_speech: "Noun",
        difficulty: "Easy",
        sentence: "A healthy morning routine builds sustainable energy.",
        synonyms: ["Habit", "Schedule", "Regimen"]
    },
    {
        id: 10,
        level_no: 2,
        word: "Nutrition",
        pronunciation: "নিউট্রিশন",
        meaning: "পুষ্টি / সুষম খাদ্য",
        part_of_speech: "Noun",
        difficulty: "Medium",
        sentence: "Proper nutrition fuels both physical and mental growth.",
        synonyms: ["Nourishment", "Sustenance", "Diet"]
    },
    {
        id: 11,
        level_no: 2,
        word: "Productivity",
        pronunciation: "প্রোডাক্টিভিটি",
        meaning: "উৎপাদনশীলতা / কর্মদক্ষতা",
        part_of_speech: "Noun",
        difficulty: "Medium",
        sentence: "Focus and organization lead to remarkable productivity.",
        synonyms: ["Efficiency", "Output", "Effectiveness"]
    },
    {
        id: 12,
        level_no: 2,
        word: "Solitude",
        pronunciation: "সলিটিউড",
        meaning: "একাকিত্বের প্রশান্তি",
        part_of_speech: "Noun",
        difficulty: "Hard",
        sentence: "She found inspiration in the quiet solitude of nature.",
        synonyms: ["Seclusion", "Peacefulness", "Quietude"]
    },

    // --- LESSON 3 ---
    {
        id: 13,
        level_no: 3,
        word: "Destination",
        pronunciation: "ডেস্টিনেশন",
        meaning: "গন্তব্যস্থল",
        part_of_speech: "Noun",
        difficulty: "Easy",
        sentence: "Cox's Bazar is a world-renowned beach destination.",
        synonyms: ["Goal", "Journey's end", "Target"]
    },
    {
        id: 14,
        level_no: 3,
        word: "Itinerary",
        pronunciation: "আইটিনারারি",
        meaning: "ভ্রমণসূচি / ভ্রমণ পরিকল্পনা",
        part_of_speech: "Noun",
        difficulty: "Hard",
        sentence: "Our vacation itinerary includes hiking, museums, and boating.",
        synonyms: ["Schedule", "Travel plan", "Route"]
    },
    {
        id: 15,
        level_no: 3,
        word: "Wanderlust",
        pronunciation: "ওয়ান্ডারলাস্ট",
        meaning: "ভ্রমণের তীব্র আকাঙ্ক্ষা",
        part_of_speech: "Noun",
        difficulty: "Hard",
        sentence: "His wanderlust drove him to explore distant cultures.",
        synonyms: ["Travel urge", "Exploration spirit", "Curiosity"]
    },
    {
        id: 16,
        level_no: 3,
        word: "Scenic",
        pronunciation: "সিনিক",
        meaning: "নয়নাভিরাম / প্রাকৃতিক সুন্দর",
        part_of_speech: "Adjective",
        difficulty: "Easy",
        sentence: "The train ride offers breathtaking scenic views.",
        synonyms: ["Picturesque", "Breathtaking", "Panoramic"]
    },
    {
        id: 17,
        level_no: 3,
        word: "Expedite",
        pronunciation: "এক্সপেডাইট",
        meaning: "ত্বরান্বিত বা দ্রুততর করা",
        part_of_speech: "Verb",
        difficulty: "Hard",
        sentence: "We requested the airline to expedite our baggage handling.",
        synonyms: ["Accelerate", "Hasten", "Speed up"]
    },
    {
        id: 18,
        level_no: 3,
        word: "Tranquil",
        pronunciation: "ট্রাঙ্কুইল",
        meaning: "শান্ত / প্রশান্তিময়",
        part_of_speech: "Adjective",
        difficulty: "Medium",
        sentence: "The village river was serene and tranquil at sunrise.",
        synonyms: ["Peaceful", "Calm", "Serene"]
    },

    // --- LESSON 4 ---
    {
        id: 19,
        level_no: 4,
        word: "Ambition",
        pronunciation: "অ্যাম্বিশন",
        meaning: "উচ্চাকাঙ্ক্ষা / লক্ষ্য",
        part_of_speech: "Noun",
        difficulty: "Easy",
        sentence: "Her ambition is to create innovative software for education.",
        synonyms: ["Aspiration", "Goal", "Drive"]
    },
    {
        id: 20,
        level_no: 4,
        word: "Collaborate",
        pronunciation: "কোলাবোরেট",
        meaning: "সহযোগিতা করা / একসঙ্গে কাজ করা",
        part_of_speech: "Verb",
        difficulty: "Medium",
        sentence: "Engineers collaborate across global teams seamlessly.",
        synonyms: ["Cooperate", "Team up", "Work together"]
    },
    {
        id: 21,
        level_no: 4,
        word: "Resilient",
        pronunciation: "রেজিলিয়েন্ট",
        meaning: "প্রতিকূলতা কাটিয়ে উঠতে সক্ষম",
        part_of_speech: "Adjective",
        difficulty: "Medium",
        sentence: "Resilient individuals emerge stronger from every challenge.",
        synonyms: ["Adaptable", "Tough", "Steadfast"]
    },
    {
        id: 22,
        level_no: 4,
        word: "Innovation",
        pronunciation: "ইনোভেশন",
        meaning: "উদ্ভাবন / নতুনত্ব",
        part_of_speech: "Noun",
        difficulty: "Medium",
        sentence: "Technological innovation powers modern everyday life.",
        synonyms: ["Invention", "Creativity", "Breakthrough"]
    },
    {
        id: 23,
        level_no: 4,
        word: "Integrity",
        pronunciation: "ইন্টেগ্রিটি",
        meaning: "সততা / নৈতিক চরিত্র",
        part_of_speech: "Noun",
        difficulty: "Medium",
        sentence: "Professional integrity earns lifelong trust and respect.",
        synonyms: ["Honesty", "Probity", "Uprightness"]
    },
    {
        id: 24,
        level_no: 4,
        word: "Perseverance",
        pronunciation: "পারসিভিয়ারেন্স",
        meaning: "অধ্যবসায় / দৃঢ় সংকল্প",
        part_of_speech: "Noun",
        difficulty: "Hard",
        sentence: "Through continuous perseverance, she mastered fluent English.",
        synonyms: ["Persistence", "Determination", "Dedication"]
    },

    // --- LESSON 5 ---
    {
        id: 25,
        level_no: 5,
        word: "Empathy",
        pronunciation: "এমপ্যাথি",
        meaning: "সহমর্মিতা / সমানুভূতি",
        part_of_speech: "Noun",
        difficulty: "Medium",
        sentence: "Empathy is key to understanding others' perspectives.",
        synonyms: ["Compassion", "Sympathy", "Understanding"]
    },
    {
        id: 26,
        level_no: 5,
        word: "Optimistic",
        pronunciation: "অপটিমিস্টিক",
        meaning: "আশাবাদী / ইতিবাচক",
        part_of_speech: "Adjective",
        difficulty: "Easy",
        sentence: "Stay optimistic even when facing difficult times.",
        synonyms: ["Hopeful", "Positive", "Confident"]
    },
    {
        id: 27,
        level_no: 5,
        word: "Benevolent",
        pronunciation: "বেনেভোলেন্ট",
        meaning: "হিতৈষী / দয়ালু",
        part_of_speech: "Adjective",
        difficulty: "Hard",
        sentence: "The benevolent mentor supported hundreds of ambitious students.",
        synonyms: ["Kindhearted", "Generous", "Charitable"]
    },
    {
        id: 28,
        level_no: 5,
        word: "Courageous",
        pronunciation: "কারেজাস",
        meaning: "সাহসী / নির্ভীক",
        part_of_speech: "Adjective",
        difficulty: "Easy",
        sentence: "It takes a courageous heart to stand up for the truth.",
        synonyms: ["Brave", "Valiant", "Fearless"]
    },
    {
        id: 29,
        level_no: 5,
        word: "Serene",
        pronunciation: "সেরিন",
        meaning: "স্নিগ্ধ / শান্ত ও সমাহিত",
        part_of_speech: "Adjective",
        difficulty: "Medium",
        sentence: "Her serene presence brought tranquility to the crowded room.",
        synonyms: ["Peaceful", "Calm", "Untroubled"]
    },
    {
        id: 30,
        level_no: 5,
        word: "Humble",
        pronunciation: "হাম্বল",
        meaning: "বিনয়ী / নম্র",
        part_of_speech: "Adjective",
        difficulty: "Easy",
        sentence: "Great leaders remain humble despite massive achievements.",
        synonyms: ["Modest", "Unassuming", "Respectful"]
    },

    // --- LESSON 6 is intentionally EMPTY by default ---
    // (Fulfills assignment requirement to demonstrate the 'No Word Found' state with alert-error.png)

    // --- LESSON 7 ---
    {
        id: 31,
        level_no: 7,
        word: "Eloquent",
        pronunciation: "ইলোক্যোয়েন্ট",
        meaning: "বাকপটু / সুস্পষ্ট ও চমৎকার বক্তা",
        part_of_speech: "Adjective",
        difficulty: "Hard",
        sentence: "Her eloquent presentation captivated every single listener.",
        synonyms: ["Articulate", "Expressive", "Fluent"]
    },
    {
        id: 32,
        level_no: 7,
        word: "Ephemeral",
        pronunciation: "ইফেমারাল",
        meaning: "ক্ষণস্থায়ী / অল্প সময়ের",
        part_of_speech: "Adjective",
        difficulty: "Hard",
        sentence: "Trends may be ephemeral, but genuine knowledge endures forever.",
        synonyms: ["Transient", "Fleeting", "Short-lived"]
    },
    {
        id: 33,
        level_no: 7,
        word: "Quintessential",
        pronunciation: "কুইন্টেসেনশিয়াল",
        meaning: "খাঁটি বা শ্রেষ্ঠ উদাহরণ",
        part_of_speech: "Adjective",
        difficulty: "Hard",
        sentence: "Tea in a clay cup is quintessential Bangladeshi hospitality.",
        synonyms: ["Classic", "Typical", "Archetypal"]
    },
    {
        id: 34,
        level_no: 7,
        word: "Serendipity",
        pronunciation: "সেরেনডিপ্যাকটি",
        meaning: "অপ্রত্যাশিত সৌভাগ্যজনক প্রাপ্তি",
        part_of_speech: "Noun",
        difficulty: "Hard",
        sentence: "Discovering this program was pure serendipity for my journey.",
        synonyms: ["Good fortune", "Happy coincidence", "Luck"]
    },
    {
        id: 35,
        level_no: 7,
        word: "Voracious",
        pronunciation: "ভোরাশিয়াস",
        meaning: "অতৃপ্ত / অত্যন্ত আগ্রহী পাঠক বা শিক্ষার্থী",
        part_of_speech: "Adjective",
        difficulty: "Hard",
        sentence: "He has a voracious appetite for learning new English vocabulary.",
        synonyms: ["Insatiable", "Avid", "Eager"]
    },
    {
        id: 36,
        level_no: 7,
        word: "Tenacious",
        pronunciation: "টিন্যাশাস",
        meaning: "নাছোড়বান্দা / সংকল্পবদ্ধ",
        part_of_speech: "Adjective",
        difficulty: "Hard",
        sentence: "Her tenacious attitude conquered all obstacles on the path.",
        synonyms: ["Persistent", "Determined", "Dogged"]
    }
];

// ==========================================
// 2. STATE MANAGEMENT
// ==========================================

let allWordsList = [...fallbackWords];
let currentLevelWords = [];
let activeLevelId = null;
let currentDifficultyFilter = 'all';

// Local storage for saved bookmarks & learned tracking
let savedWordIds = JSON.parse(localStorage.getItem('janala_saved_words') || '[]');
let learnedWordIds = JSON.parse(localStorage.getItem('janala_learned_words') || '[]');
let currentUser = JSON.parse(localStorage.getItem('janala_user') || 'null');

// Flashcard practice state
let flashcardList = [];
let currentFlashcardIndex = 0;

// ==========================================
// 3. SPINNER & UI FEEDBACK
// ==========================================

const manageSpinner = (status) => {
    const spinner = document.getElementById("spinner");
    const container = document.getElementById("word_container");
    if (!spinner || !container) return;

    if (status) {
        spinner.classList.remove("hidden");
        container.classList.add("hidden");
    } else {
        spinner.classList.add("hidden");
        container.classList.remove("hidden");
    }
};

const showToast = (message, type = 'info') => {
    const toastContainer = document.getElementById("toast_container");
    if (!toastContainer) return;

    const toast = document.createElement("div");
    toast.className = `toast-item flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-sm font-medium transition-all duration-300 ${
        type === 'success' ? 'bg-emerald-600 text-white' :
        type === 'error' ? 'bg-rose-600 text-white' :
        type === 'warning' ? 'bg-amber-500 text-white' :
        'bg-slate-900 text-white'
    }`;

    const icon = type === 'success' ? '<i class="fa-solid fa-circle-check text-emerald-200"></i>' :
                 type === 'error' ? '<i class="fa-solid fa-circle-exclamation text-rose-200"></i>' :
                 type === 'warning' ? '<i class="fa-solid fa-triangle-exclamation text-amber-200"></i>' :
                 '<i class="fa-solid fa-circle-info text-blue-300"></i>';

    toast.innerHTML = `${icon} <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.remove(), 300);
    }, 2800);
};

// ==========================================
// 4. LESSONS LOADING (API-01 with fallback)
// ==========================================

const removeActive = () => {
    const lessonBtns = document.querySelectorAll(".lesson-btn");
    lessonBtns.forEach(btn => btn.classList.remove("active"));
};

const loadlesson = async () => {
    const url = "https://openapi.programming-hero.com/api/levels/all";
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (data && data.data && data.data.length > 0) {
            displaylesson(data.data);
            return;
        }
        throw new Error("No data in response");
    } catch (error) {
        // Fallback to high quality curated dataset
        displaylesson(fallbackLessons);
    }
};

const displaylesson = (lessons) => {
    const levelContainer = document.getElementById("level_container");
    if (!levelContainer) return;
    levelContainer.innerHTML = "";

    lessons.forEach(level => {
        const btn = document.createElement("button");
        btn.id = `lesson_btn_${level.level_no}`;
        btn.className = "btn lesson-btn bg-white hover:bg-blue-50 text-slate-700 border border-slate-200 hover:border-blue-400 font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-all duration-200 flex items-center gap-2 group";
        btn.setAttribute("aria-label", `Load Lesson ${level.level_no}`);
        btn.innerHTML = `
            <i class="fa-solid fa-book-open text-primary group-hover:scale-110 transition-transform"></i>
            <span>Lesson ${level.level_no}</span>
        `;
        btn.addEventListener("click", () => loadword(level.level_no));
        levelContainer.appendChild(btn);
    });

    // Auto-load first lesson for great first-time impression
    if (lessons.length > 0) {
        loadword(1);
    }
};

// ==========================================
// 5. WORDS LOADING (API-02 with fallback)
// ==========================================

const loadword = async (id) => {
    activeLevelId = id;
    manageSpinner(true);
    removeActive();

    const activeBtn = document.getElementById(`lesson_btn_${id}`);
    if (activeBtn) {
        activeBtn.classList.add("active");
    }

    // Update section subtitle
    const lessonSub = document.getElementById("current_lesson_title");
    if (lessonSub) {
        const meta = fallbackLessons.find(l => l.level_no === id);
        lessonSub.textContent = meta ? `Lesson ${id}: ${meta.lessonName} (${meta.banglaTitle})` : `Lesson ${id}`;
    }

    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (data && Array.isArray(data.data)) {
            currentLevelWords = data.data;
            applyDifficultyFilter();
            return;
        }
        throw new Error("Empty level data");
    } catch (error) {
        // Fallback to local dataset for this level
        const words = allWordsList.filter(w => w.level_no === id);
        currentLevelWords = words;
        applyDifficultyFilter();
    } finally {
        manageSpinner(false);
        updateLessonProgress();
    }
};

const applyDifficultyFilter = () => {
    let filtered = currentLevelWords;
    if (currentDifficultyFilter !== 'all') {
        filtered = currentLevelWords.filter(w => (w.difficulty || 'Easy').toLowerCase() === currentDifficultyFilter.toLowerCase());
    }
    displayword(filtered);
};

// Difficulty filter tabs listener
const initDifficultyFilters = () => {
    const filterButtons = document.querySelectorAll(".difficulty-filter-btn");
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => {
                b.classList.remove("bg-primary", "text-white");
                b.classList.add("bg-slate-100", "text-slate-600");
            });
            btn.classList.remove("bg-slate-100", "text-slate-600");
            btn.classList.add("bg-primary", "text-white");

            currentDifficultyFilter = btn.dataset.filter || 'all';
            applyDifficultyFilter();
        });
    });
};

// ==========================================
// 6. WORD CARDS RENDERING
// ==========================================

const displayword = (words) => {
    const wordContainer = document.getElementById("word_container");
    if (!wordContainer) return;
    wordContainer.innerHTML = "";

    // Requirement: Show No Word Found error message if no words exist
    if (!words || words.length === 0) {
        wordContainer.innerHTML = `
            <div class="col-span-full flex flex-col items-center justify-center py-16 px-4 text-center bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
                <img src="./assets/alert-error.png" alt="No words found" class="w-24 h-24 object-contain animate-bounce" />
                <p class="font-bangla text-slate-500 text-lg">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h3 class="text-3xl font-bold text-slate-800 font-bangla">নেক্সট Lesson এ যান</h3>
                <div class="flex flex-wrap gap-3 pt-2">
                    <button onclick="loadword(${activeLevelId ? (activeLevelId % 7) + 1 : 1})" class="btn bg-primary hover:bg-blue-700 text-white px-6 py-2 rounded-xl shadow-md font-bangla flex items-center gap-2">
                        <i class="fa-solid fa-arrow-right"></i> পরবর্তী লেসনে যান
                    </button>
                    ${activeLevelId === 6 ? `
                        <button onclick="addDemoWordsToLesson6()" class="btn btn-outline border-slate-300 hover:bg-slate-100 text-slate-700 px-5 py-2 rounded-xl font-bangla">
                            <i class="fa-solid fa-plus text-primary"></i> ডেমো শব্দ যোগ করুন
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
        manageSpinner(false);
        return;
    }

    words.forEach(word => {
        const isSaved = savedWordIds.includes(word.id);
        const isLearned = learnedWordIds.includes(word.id);

        const card = document.createElement("div");
        card.className = "word-card bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:border-blue-300 flex flex-col justify-between relative group";
        
        // Difficulty color mapping
        const difficultyBadge = word.difficulty === 'Hard' ? 'bg-rose-50 text-rose-600 border-rose-200' :
                               word.difficulty === 'Medium' ? 'bg-amber-50 text-amber-600 border-amber-200' :
                               'bg-emerald-50 text-emerald-600 border-emerald-200';

        card.innerHTML = `
            <div>
                <!-- Top Meta: Part of speech, difficulty & Favorite bookmark button -->
                <div class="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                    <div class="flex items-center gap-1.5 flex-wrap">
                        <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full border ${difficultyBadge}">
                            ${word.difficulty || 'Normal'}
                        </span>
                        <span class="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                            ${word.part_of_speech || 'Word'}
                        </span>
                    </div>
                    <div class="flex items-center gap-1">
                        <button onclick="toggleLearned(${word.id}, this)" 
                                title="${isLearned ? 'Mark as Unlearned' : 'Mark as Learned'}"
                                class="p-1.5 rounded-lg transition-colors ${isLearned ? 'text-emerald-600 bg-emerald-50' : 'text-slate-300 hover:text-emerald-500 hover:bg-slate-100'}">
                            <i class="fa-solid fa-circle-check text-lg"></i>
                        </button>
                        <button onclick="toggleSaveWord(${word.id}, this)" 
                                title="Save to Favorites"
                                class="heart-btn p-1.5 rounded-lg text-slate-300 hover:text-rose-500 hover:bg-slate-100 transition-colors ${isSaved ? 'saved' : ''}">
                            <i class="${isSaved ? 'fa-solid' : 'fa-regular'} fa-heart text-lg"></i>
                        </button>
                    </div>
                </div>

                <!-- Word & Pronunciation -->
                <div class="py-5 text-center">
                    <h3 class="text-2xl font-bold text-slate-800 tracking-tight group-hover:text-primary transition-colors">
                        ${word.word ? word.word : 'শব্দ পাওয়া যায়নি'}
                    </h3>
                    <p class="text-xs uppercase tracking-wider text-slate-400 font-semibold mt-1">Meaning & Pronunciation</p>
                    <div class="mt-2.5 font-bangla text-slate-700">
                        <span class="text-xl font-bold text-primary">${word.meaning ? word.meaning : 'অর্থ নেই'}</span>
                        <span class="text-slate-400 mx-1">/</span>
                        <span class="text-slate-600 font-medium">${word.pronunciation ? word.pronunciation : 'N/A'}</span>
                    </div>
                </div>
            </div>

            <!-- Action Buttons -->
            <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <button onclick="loadWordDetail(${word.id})" 
                        class="flex-1 py-2.5 px-3 rounded-xl bg-blue-50/80 hover:bg-primary text-primary hover:text-white font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2"
                        aria-label="View Details of ${word.word}">
                    <i class="fa-solid fa-circle-info"></i>
                    <span>বিস্তারিত</span>
                </button>
                <button onclick="pronounceWord('${word.word ? word.word.replace(/'/g, "\\'") : ''}', this)" 
                        class="p-2.5 px-4 rounded-xl bg-blue-50/80 hover:bg-primary text-primary hover:text-white transition-all duration-200 flex items-center justify-center"
                        title="Listen Pronunciation"
                        aria-label="Pronounce ${word.word}">
                    <i class="fa-solid fa-volume-high text-base"></i>
                </button>
            </div>
        `;
        wordContainer.appendChild(card);
    });

    manageSpinner(false);
};

// Helper for Demo words in Lesson 6
const addDemoWordsToLesson6 = () => {
    const demoWords = [
        {
            id: 901,
            level_no: 6,
            word: "Serendipity",
            pronunciation: "সেরেনডিপ্যাকটি",
            meaning: "অপ্রত্যাশিত সৌভাগ্য",
            part_of_speech: "Noun",
            difficulty: "Hard",
            sentence: "Finding my old notebook was pure serendipity.",
            synonyms: ["Luck", "Coincidence", "Fortune"]
        },
        {
            id: 902,
            level_no: 6,
            word: "Perseverance",
            pronunciation: "পারসিভিয়ারেন্স",
            meaning: "অধ্যবসায়",
            part_of_speech: "Noun",
            difficulty: "Medium",
            sentence: "Success requires passion and constant perseverance.",
            synonyms: ["Persistence", "Grit", "Determination"]
        }
    ];
    allWordsList.push(...demoWords);
    currentLevelWords = demoWords;
    displayword(demoWords);
    showToast("Lesson 6 এ ডেমো শব্দ যোগ করা হয়েছে!", "success");
};

// ==========================================
// 7. VOCABULARY DETAILS MODAL (API-03)
// ==========================================

const loadWordDetail = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (data && data.data) {
            displayWordDetail(data.data);
            return;
        }
        throw new Error("No modal data");
    } catch (error) {
        // Fallback to local dataset
        const word = allWordsList.find(w => w.id === Number(id));
        if (word) {
            displayWordDetail(word);
        } else {
            showToast("শব্দের বিস্তারিত তথ্য পাওয়া যায়নি।", "error");
        }
    }
};

const displayWordDetail = (data) => {
    const modalBox = document.getElementById("word_detail");
    if (!modalBox) return;

    const isSaved = savedWordIds.includes(data.id);
    const isLearned = learnedWordIds.includes(data.id);

    const synonymsHtml = (data.synonyms && data.synonyms.length > 0)
        ? data.synonyms.map(syn => `
            <button onclick="pronounceWord('${syn.replace(/'/g, "\\'")}', this)" 
                    class="px-3.5 py-1.5 rounded-lg bg-blue-50 text-primary hover:bg-primary hover:text-white text-sm font-medium border border-blue-100 transition-all flex items-center gap-1.5 group">
                <i class="fa-solid fa-volume-high text-xs opacity-70 group-hover:opacity-100"></i>
                <span>${syn}</span>
            </button>
          `).join("")
        : `<span class="text-slate-400 text-sm">কোন সমার্থক শব্দ পাওয়া যায়নি</span>`;

    modalBox.innerHTML = `
        <div class="space-y-6">
            <!-- Modal Header -->
            <div class="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                    <div class="flex items-center gap-2 flex-wrap">
                        <h2 class="text-3xl font-extrabold text-slate-800 tracking-tight">${data.word || 'N/A'}</h2>
                        <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 text-primary font-bangla">
                            ${data.part_of_speech || 'Vocabulary'}
                        </span>
                    </div>
                    <div class="flex items-center gap-2 mt-1 text-slate-600 font-bangla text-lg">
                        <button onclick="pronounceWord('${(data.word || '').replace(/'/g, "\\'")}', this)" 
                                class="text-primary hover:scale-110 transition-transform p-1"
                                title="শুনুন">
                            <i class="fa-solid fa-volume-high"></i>
                        </button>
                        <span>উচ্চারণ: <strong>${data.pronunciation || 'N/A'}</strong></span>
                    </div>
                </div>
                <div class="flex items-center gap-2">
                    <button onclick="toggleSaveWord(${data.id}); updateModalBookmark(${data.id})" 
                            id="modal_bookmark_btn"
                            class="p-2.5 rounded-xl border border-slate-200 hover:border-rose-300 text-slate-400 hover:text-rose-500 transition-colors ${isSaved ? 'text-rose-500 bg-rose-50' : ''}"
                            title="সংরক্ষণ করুন">
                        <i class="${isSaved ? 'fa-solid' : 'fa-regular'} fa-heart text-xl"></i>
                    </button>
                </div>
            </div>

            <!-- Meaning Section -->
            <div class="bg-blue-50/60 rounded-xl p-4 border border-blue-100/80">
                <h4 class="text-xs font-semibold text-primary uppercase tracking-wider font-bangla">বাংলা অর্থ (Meaning)</h4>
                <p class="text-2xl font-bold text-slate-800 font-bangla mt-1">${data.meaning || 'অর্থ পাওয়া যায়নি'}</p>
            </div>

            <!-- Example Sentence -->
            <div class="space-y-2">
                <h4 class="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <i class="fa-solid fa-quote-left text-primary"></i> Example Sentence
                </h4>
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 italic text-base leading-relaxed">
                    "${data.sentence || 'No example sentence available.'}"
                </div>
            </div>

            <!-- Synonyms -->
            <div class="space-y-2">
                <h4 class="text-xs font-semibold text-slate-400 uppercase tracking-wider font-bangla">
                    সমার্থক শব্দ গুলো (Synonyms - শুনুন ক্লিক করে)
                </h4>
                <div class="flex flex-wrap gap-2 pt-1">
                    ${synonymsHtml}
                </div>
            </div>

            <!-- Action Buttons inside Modal -->
            <div class="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button onclick="completeLearning(${data.id})" 
                        class="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition-colors flex items-center justify-center gap-2 shadow-sm font-bangla">
                    <i class="fa-solid fa-check"></i>
                    <span>Complete Learning (শেখা সম্পন্ন)</span>
                </button>
                <form method="dialog" class="w-full sm:w-auto">
                    <button class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm transition-colors font-bangla">
                        বন্ধ করুন
                    </button>
                </form>
            </div>
        </div>
    `;

    const dialog = document.getElementById("word_modal");
    if (dialog) {
        dialog.showModal();
    }
};

const updateModalBookmark = (id) => {
    const isSaved = savedWordIds.includes(id);
    const btn = document.getElementById("modal_bookmark_btn");
    if (btn) {
        btn.innerHTML = `<i class="${isSaved ? 'fa-solid' : 'fa-regular'} fa-heart text-xl"></i>`;
        if (isSaved) {
            btn.classList.add("text-rose-500", "bg-rose-50");
        } else {
            btn.classList.remove("text-rose-500", "bg-rose-50");
        }
    }
};

const completeLearning = (id) => {
    if (!learnedWordIds.includes(id)) {
        learnedWordIds.push(id);
        localStorage.setItem('janala_learned_words', JSON.stringify(learnedWordIds));
        showToast("Great job! শব্দটির শেখা সম্পন্ন হিসেবে চিহ্নিত হয়েছে।", "success");
    }
    const dialog = document.getElementById("word_modal");
    if (dialog) dialog.close();
    updateLessonProgress();
    applyDifficultyFilter();
};

// ==========================================
// 8. TEXT-TO-SPEECH PRONUNCIATION
// ==========================================

const pronounceWord = (word, btnElement = null) => {
    if (!word) return;

    if (!('speechSynthesis' in window)) {
        showToast("আপনার ব্রাউজারে স্পিচ সিন্থেসিস সাপোর্ট নেই।", "error");
        return;
    }

    window.speechSynthesis.cancel(); // Stop active utterance

    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-US";
    utterance.rate = 0.88; // slightly slower for clean educational clarity
    utterance.pitch = 1.0;

    if (btnElement) {
        const icon = btnElement.querySelector("i") || btnElement;
        icon.classList.add("speaking-animation");
        utterance.onend = () => icon.classList.remove("speaking-animation");
        utterance.onerror = () => icon.classList.remove("speaking-animation");
    }

    window.speechSynthesis.speak(utterance);
};

// ==========================================
// 9. BOOKMARKS / SAVED WORDS FEATURE
// ==========================================

const toggleSaveWord = (id, btnElement = null) => {
    const index = savedWordIds.indexOf(id);
    const word = allWordsList.find(w => w.id === id);
    const wordName = word ? word.word : 'শব্দ';

    if (index === -1) {
        savedWordIds.push(id);
        showToast(`'${wordName}' ফেভারিটে সংরক্ষণ করা হয়েছে ❤️`, "success");
    } else {
        savedWordIds.splice(index, 1);
        showToast(`'${wordName}' ফেভারিট থেকে সরানো হয়েছে`, "info");
    }

    localStorage.setItem('janala_saved_words', JSON.stringify(savedWordIds));
    updateSavedCounter();

    if (btnElement) {
        const isSaved = savedWordIds.includes(id);
        if (isSaved) {
            btnElement.classList.add("saved");
            btnElement.innerHTML = '<i class="fa-solid fa-heart text-lg"></i>';
        } else {
            btnElement.classList.remove("saved");
            btnElement.innerHTML = '<i class="fa-regular fa-heart text-lg"></i>';
        }
    }

    renderSavedWordsList();
};

const toggleLearned = (id, btnElement = null) => {
    const index = learnedWordIds.indexOf(id);
    const word = allWordsList.find(w => w.id === id);
    const wordName = word ? word.word : 'শব্দ';

    if (index === -1) {
        learnedWordIds.push(id);
        showToast(`'${wordName}' সম্পন্ন হয়েছে! 🎉`, "success");
    } else {
        learnedWordIds.splice(index, 1);
        showToast(`'${wordName}' অপূর্ণ তালিকায় ফিরিয়ে নেওয়া হয়েছে`, "info");
    }

    localStorage.setItem('janala_learned_words', JSON.stringify(learnedWordIds));
    updateLessonProgress();
    applyDifficultyFilter();
};

const updateSavedCounter = () => {
    const badge = document.getElementById("saved_counter_badge");
    const navBadge = document.getElementById("nav_saved_count");
    if (badge) badge.textContent = savedWordIds.length;
    if (navBadge) navBadge.textContent = savedWordIds.length;
};

const updateLessonProgress = () => {
    const progressText = document.getElementById("lesson_progress_text");
    const progressBar = document.getElementById("lesson_progress_bar");
    if (!progressText || !progressBar) return;

    if (!currentLevelWords || currentLevelWords.length === 0) {
        progressText.textContent = "0/0";
        progressBar.style.width = "0%";
        return;
    }

    const completedInThisLevel = currentLevelWords.filter(w => learnedWordIds.includes(w.id)).length;
    const totalInThisLevel = currentLevelWords.length;
    const percentage = Math.round((completedInThisLevel / totalInThisLevel) * 100);

    progressText.textContent = `${completedInThisLevel}/${totalInThisLevel} (${percentage}%)`;
    progressBar.style.width = `${percentage}%`;
};

// ==========================================
// 10. SAVED WORDS DRAWER
// ==========================================

const openSavedDrawer = () => {
    const drawer = document.getElementById("saved_words_drawer");
    const backdrop = document.getElementById("saved_drawer_backdrop");
    const panel = document.getElementById("saved_drawer_panel");
    if (!drawer) return;

    renderSavedWordsList();
    drawer.classList.remove("hidden");
    setTimeout(() => {
        if (backdrop) backdrop.classList.remove("opacity-0");
        if (panel) panel.classList.remove("translate-x-full");
    }, 10);
};

const closeSavedDrawer = () => {
    const drawer = document.getElementById("saved_words_drawer");
    const backdrop = document.getElementById("saved_drawer_backdrop");
    const panel = document.getElementById("saved_drawer_panel");
    if (!drawer) return;

    if (backdrop) backdrop.classList.add("opacity-0");
    if (panel) panel.classList.add("translate-x-full");
    setTimeout(() => {
        drawer.classList.add("hidden");
    }, 300);
};

const renderSavedWordsList = () => {
    const container = document.getElementById("saved_words_list");
    if (!container) return;
    container.innerHTML = "";

    const savedWords = allWordsList.filter(w => savedWordIds.includes(w.id));

    if (savedWords.length === 0) {
        container.innerHTML = `
            <div class="py-16 text-center text-slate-400 space-y-3 font-bangla">
                <i class="fa-regular fa-heart text-5xl text-slate-300"></i>
                <p class="text-lg">এখনো কোনো শব্দ সংরক্ষণ করা হয়নি।</p>
                <p class="text-sm text-slate-400">শব্দ কার্ডের হার্ট আইকনে ক্লিক করে সংরক্ষণ করুন।</p>
            </div>
        `;
        return;
    }

    savedWords.forEach(word => {
        const item = document.createElement("div");
        item.className = "bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex items-center justify-between gap-3 hover:border-blue-200 transition-colors";
        item.innerHTML = `
            <div>
                <h4 class="font-bold text-slate-800 text-lg">${word.word}</h4>
                <p class="text-sm font-bangla text-primary font-medium">${word.meaning} <span class="text-slate-400 font-normal">(${word.pronunciation})</span></p>
            </div>
            <div class="flex items-center gap-2">
                <button onclick="pronounceWord('${word.word.replace(/'/g, "\\'")}', this)" 
                        class="p-2 rounded-lg bg-blue-50 text-primary hover:bg-primary hover:text-white transition-colors"
                        title="শুনুন">
                    <i class="fa-solid fa-volume-high"></i>
                </button>
                <button onclick="toggleSaveWord(${word.id}); renderSavedWordsList(); applyDifficultyFilter()" 
                        class="p-2 rounded-lg bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white transition-colors"
                        title="সরিয়ে ফেলুন">
                    <i class="fa-solid fa-trash-can text-sm"></i>
                </button>
            </div>
        `;
        container.appendChild(item);
    });
};

const clearAllSavedWords = () => {
    if (savedWordIds.length === 0) return;
    if (confirm("আপনি কি সব সংরক্ষিত শব্দ মুছে ফেলতে চান?")) {
        savedWordIds = [];
        localStorage.setItem('janala_saved_words', JSON.stringify(savedWordIds));
        updateSavedCounter();
        renderSavedWordsList();
        applyDifficultyFilter();
        showToast("সংরক্ষিত তালিকা খালি করা হয়েছে", "info");
    }
};

// ==========================================
// 11. SEARCH FUNCTIONALITY (API-04 with fallback)
// ==========================================

const handleSearch = async () => {
    const input = document.getElementById("input_search");
    if (!input) return;
    const query = input.value.trim().toLowerCase();

    if (!query) {
        showToast("অনুগ্রহ করে খোঁজার জন্য একটি শব্দ লিখুন।", "warning");
        if (activeLevelId) loadword(activeLevelId);
        return;
    }

    manageSpinner(true);
    removeActive(); // Resets active button as required

    // Update title
    const lessonSub = document.getElementById("current_lesson_title");
    if (lessonSub) lessonSub.textContent = `খোঁজার ফলাফল: "${query}"`;

    const url = "https://openapi.programming-hero.com/api/words/all";
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Search API unreachable");
        const data = await response.json();
        if (data && Array.isArray(data.data)) {
            const results = data.data.filter(w =>
                (w.word && w.word.toLowerCase().includes(query)) ||
                (w.meaning && w.meaning.toLowerCase().includes(query)) ||
                (w.pronunciation && w.pronunciation.toLowerCase().includes(query))
            );
            displayword(results);
            return;
        }
        throw new Error("No array in API search");
    } catch (err) {
        // Fallback filter over all available words
        const results = allWordsList.filter(w =>
            (w.word && w.word.toLowerCase().includes(query)) ||
            (w.meaning && w.meaning.toLowerCase().includes(query)) ||
            (w.pronunciation && w.pronunciation.toLowerCase().includes(query)) ||
            (w.synonyms && w.synonyms.some(s => s.toLowerCase().includes(query)))
        );
        displayword(results);
    } finally {
        manageSpinner(false);
    }
};

const initSearchEvents = () => {
    const btn = document.getElementById("btn_search");
    const input = document.getElementById("input_search");
    const clearBtn = document.getElementById("btn_clear_search");

    if (btn) btn.addEventListener("click", handleSearch);

    if (input) {
        input.addEventListener("keyup", (e) => {
            if (e.key === "Enter") handleSearch();
            if (clearBtn) {
                if (input.value.length > 0) clearBtn.classList.remove("hidden");
                else clearBtn.classList.add("hidden");
            }
        });
    }

    if (clearBtn && input) {
        clearBtn.addEventListener("click", () => {
            input.value = "";
            clearBtn.classList.add("hidden");
            if (activeLevelId) loadword(activeLevelId);
            else loadword(1);
        });
    }
};

// ==========================================
// 12. FLASHCARD PRACTICE MODE
// ==========================================

const openFlashcardModal = () => {
    flashcardList = (currentLevelWords && currentLevelWords.length > 0) ? [...currentLevelWords] : [...allWordsList.slice(0, 10)];
    if (flashcardList.length === 0) {
        showToast("অনুশীলনের জন্য কোনো শব্দ পাওয়া যায়নি।", "warning");
        return;
    }
    currentFlashcardIndex = 0;
    renderFlashcard();

    const dialog = document.getElementById("flashcard_modal");
    if (dialog) dialog.showModal();
};

const renderFlashcard = () => {
    const cardEl = document.getElementById("flashcard_element");
    const counterEl = document.getElementById("flashcard_counter");
    if (!cardEl) return;

    cardEl.classList.remove("flipped");
    const word = flashcardList[currentFlashcardIndex];
    if (!word) return;

    if (counterEl) {
        counterEl.textContent = `${currentFlashcardIndex + 1} / ${flashcardList.length}`;
    }

    const front = cardEl.querySelector(".flip-card-front");
    const back = cardEl.querySelector(".flip-card-back");

    if (front) {
        front.innerHTML = `
            <div class="space-y-3">
                <span class="text-xs uppercase tracking-widest text-blue-200 bg-blue-800/40 px-3 py-1 rounded-full">English Word</span>
                <h2 class="text-4xl font-extrabold text-white tracking-tight">${word.word}</h2>
                <p class="text-blue-100 text-sm font-bangla">উচ্চারণ: ${word.pronunciation}</p>
                <div class="pt-4 flex items-center justify-center gap-2">
                    <button onclick="event.stopPropagation(); pronounceWord('${word.word.replace(/'/g, "\\'")}', this)" class="p-2.5 rounded-full bg-white/20 hover:bg-white text-white hover:text-primary transition-all">
                        <i class="fa-solid fa-volume-high"></i>
                    </button>
                </div>
                <p class="text-xs text-blue-200 pt-3">👉 কার্ডে ক্লিক করে অর্থ ও বাক্য দেখুন</p>
            </div>
        `;
    }

    if (back) {
        back.innerHTML = `
            <div class="space-y-3 p-4">
                <span class="text-xs uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full font-bangla">বাংলা অর্থ</span>
                <h3 class="text-3xl font-bold text-slate-800 font-bangla">${word.meaning}</h3>
                <p class="text-sm text-slate-600 italic">"${word.sentence || ''}"</p>
                <p class="text-xs text-slate-400 pt-3">👉 পুনরায় ক্লিক করে সামনে ফিরুন</p>
            </div>
        `;
    }
};

const flipFlashcard = () => {
    const cardEl = document.getElementById("flashcard_element");
    if (cardEl) cardEl.classList.toggle("flipped");
};

const nextFlashcard = () => {
    if (currentFlashcardIndex < flashcardList.length - 1) {
        currentFlashcardIndex++;
        renderFlashcard();
    } else {
        showToast("অভিনন্দন! আপনি সবগুলো কার্ড সম্পন্ন করেছেন।", "success");
    }
};

const prevFlashcard = () => {
    if (currentFlashcardIndex > 0) {
        currentFlashcardIndex--;
        renderFlashcard();
    }
};

// ==========================================
// 13. USER AUTHENTICATION & LOGIN/LOGOUT
// ==========================================

const checkAuth = () => {
    const userContainer = document.getElementById("user_nav_section");
    const heroAuthContainer = document.getElementById("hero_auth_container");

    if (currentUser && currentUser.isLoggedIn) {
        if (userContainer) {
            userContainer.innerHTML = `
                <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm shadow-sm ring-2 ring-blue-100">
                        ${currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <span class="text-sm font-semibold text-slate-700 hidden sm:inline">স্বাগতম, ${currentUser.name}!</span>
                    <button onclick="logoutUser()" class="btn btn-outline border-slate-300 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-300 text-slate-600 text-xs px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 font-bangla">
                        <i class="fa-solid fa-right-from-bracket"></i>
                        <span>লগআউট</span>
                    </button>
                </div>
            `;
        }

        if (heroAuthContainer) {
            heroAuthContainer.innerHTML = `
                <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between gap-4 w-full max-w-md">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
                            ${currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <div>
                            <h4 class="font-bold text-sm font-bangla">লগইন অবস্থায় আছেন: ${currentUser.name}</h4>
                            <p class="text-xs text-emerald-600 font-bangla">শেখা চালিয়ে যেতে যেকোনো Lesson বেছে নিন।</p>
                        </div>
                    </div>
                    <a href="#level_container" class="btn bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-4 py-2 rounded-xl font-bangla shadow-sm">
                        লেসনে যান
                    </a>
                </div>
            `;
        }
    } else {
        if (userContainer) {
            userContainer.innerHTML = `
                <a href="#banner_section" class="btn bg-primary hover:bg-blue-700 text-white font-medium text-xs sm:text-sm px-4 py-2 rounded-xl shadow-sm transition-all flex items-center gap-2 font-bangla">
                    <i class="fa-solid fa-user"></i>
                    <span>লগইন করুন</span>
                </a>
            `;
        }
    }
};

const handleHeroLogin = (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("hero_input_name");
    const passInput = document.getElementById("hero_input_pass");

    const name = nameInput ? nameInput.value.trim() : "";
    const pass = passInput ? passInput.value.trim() : "";

    if (!name) {
        showToast("অনুগ্রহ করে আপনার নাম লিখুন।", "warning");
        return;
    }

    currentUser = {
        name: name,
        isLoggedIn: true,
        loginDate: new Date().toISOString()
    };
    localStorage.setItem('janala_user', JSON.stringify(currentUser));
    checkAuth();
    showToast(`স্বাগতম ${name}! আপনার শেখার যাত্রা শুরু হলো 🎉`, "success");

    // Smooth scroll to lessons
    const lessonSec = document.getElementById("level_container");
    if (lessonSec) {
        lessonSec.scrollIntoView({ behavior: 'smooth' });
    }
};

const logoutUser = () => {
    currentUser = null;
    localStorage.removeItem('janala_user');
    checkAuth();
    showToast("সফলভাবে লগআউট করা হয়েছে।", "info");
    location.reload();
};

// ==========================================
// 14. INITIALIZATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    loadlesson();
    initSearchEvents();
    initDifficultyFilters();
    updateSavedCounter();
    checkAuth();

    // Hero login form listener
    const heroForm = document.getElementById("hero_login_form");
    if (heroForm) {
        heroForm.addEventListener("submit", handleHeroLogin);
    }

    // Modal click-outside-to-dismiss support
    const wordModal = document.getElementById("word_modal");
    if (wordModal) {
        wordModal.addEventListener("click", (e) => {
            const rect = wordModal.getBoundingClientRect();
            if (
                e.clientX < rect.left ||
                e.clientX > rect.right ||
                e.clientY < rect.top ||
                e.clientY > rect.bottom
            ) {
                wordModal.close();
            }
        });
    }

    const flashModal = document.getElementById("flashcard_modal");
    if (flashModal) {
        flashModal.addEventListener("click", (e) => {
            const rect = flashModal.getBoundingClientRect();
            if (
                e.clientX < rect.left ||
                e.clientX > rect.right ||
                e.clientY < rect.top ||
                e.clientY > rect.bottom
            ) {
                flashModal.close();
            }
        });
    }
});
