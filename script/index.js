//https://openapi.programming-hero.com/api/levels/all
const loadlesson = () => {
    const url = "https://openapi.programming-hero.com/api/levels/all"
    fetch(url)
        .then(res => res.json())
        .then(data => displaylesson(data))
}
//manage spinner loading
const manageSpinner = (status) => {
    if (status == true) {
        document.getElementById("spinner").classList.remove("hidden");
        document.getElementById("word_container").classList.add("hidden");

    }
    else {
        document.getElementById("spinner").classList.add("hidden");
        document.getElementById("word_container").classList.remove("hidden");
    }
}
function removeActive() {
    const lessonBtn = document.querySelectorAll(".lesson_btn");
    lessonBtn.forEach(btn => {
        btn.classList.remove("active");
    });
}
const loadword = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    manageSpinner(true);
    fetch(url)
        .then(res => res.json())
        .then(data => {
            displayword(data.data)
            //add active class to the clicked button
            removeActive();
            const lessonBtn = document.getElementById(`lesson_btn_${id}`);
            lessonBtn.classList.add("active");
        })
}
//loadworddetail
// https://openapi.programming-hero.com/api/word/4

const loadWordDetail = (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    fetch(url)
        .then(res => res.json())
        .then(data => displayWordDetail(data.data))
}
displayWordDetail = (data) => {
    const wordDetail = document.getElementById("word_detail");
    wordDetail.innerHTML = `
    <div class="space-y-2">
                    <div>
                        <h2 class="font-bold text-xl">${data.word} (<i class="fa-solid fa-microphone"></i> ${data.pronunciation})</h2>
                        <h4 class="font-bold ">${data.meaning}</h4>
                    </div>
                    <div>
                        <h4 class="font-bold ">Example</h4>
                        <p class="text-gray-500">${data.sentence}</p>
                    </div>
                    <div>
                        <h4 class="font-bold">সমার্থক শব্দ গুলো</h4>
                        <span class="btn">${data.synonyms[0]}</span>
                        <span class="btn">${data.synonyms[1]}</span>
                        <span class="btn">${data.synonyms[2]}</span>
                    </div>

                </div>
    `;
    document.getElementById("my_modal_5").showModal();
}
displaylesson = (data) => {
    //1.get the container and empty it
    const levelContainer = document.getElementById("level_container");
    levelContainer.innerHTML = "";

    //2.loop through the data for of loop use
    for (const level of data.data) {
        //3.create the html elements
        const btndiv = document.createElement("div")
        btndiv.innerHTML = `
      <button id="lesson_btn_${level.level_no}" onclick="loadword(${level.level_no})" class="btn btn-outline lesson_btn btn-primary"><i
                                    class="fa-solid fa-book-open"></i>Lesson ${level.level_no}</button>
         
         `

        //4.append the elements to the container
        levelContainer.appendChild(btndiv);
    }


}
displayword = (words) => {
    //1.get the container and empty it
    const wordContainer = document.getElementById("word_container");
    wordContainer.innerHTML = "";
    //2. check if data is available
    if (words.length === 0) {
        wordContainer.innerHTML = `
         <div class="flex flex-col items-center justify-center col-span-full">
         <img src="./assets/alert-error.png" alt="">    
                <p class="text-gray-500">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h2 class="text-2xl font-bold mt-2">নেক্সট Lesson এ যান</h2>
            </div>
        `;
        manageSpinner(false);
        return;
    }
    //2.for each loop through all
    words.forEach(word => {
        const card = document.createElement("div")
        card.innerHTML = `
       <div>
                <div class="bg-white  py-10 px-5 rounded-lg shadow-lg text-center">
                    <h2 class="text-2xl mt-2 font-bold">${word.word ? word.word : 'N/A'}</h2>
                    <p class="text-gray-500 mt-2">Pronounciation</p>
                    <h2 class="font-bangla mt-2 text-xl">${word.meaning ? word.meaning : 'N/A'} / ${word.pronunciation ? word.pronunciation : 'N/A'}</h2>
                    <div class="flex justify-between items-center mt-5">
                        <button onclick="loadWordDetail(${word.id})" class="btn border-none bg-[#E8F4FF] btn-active btn-info"
                            aria-label="More Information"><i class="fa-solid text-primary fa-circle-info"></i> </button>
                        <button onclick="pronounceWord('${word.word}')" class="btn border-none bg-[#E8F4FF] btn-active btn-info"
                            aria-label="Listen to Pronunciation"><i class="fa-solid text-primary fa-volume-high"></i>
                        </button>
                    </div>

                </div>
            </div>
        `
        wordContainer.appendChild(card)
        manageSpinner(false);

    });

}
//search vocavulary
//https://openapi.programming-hero.com/api/words/all
document.getElementById("btn_search").addEventListener("click", function () {
    const search = document.getElementById("input_search").value.trim().toLowerCase();
    const url = `https://openapi.programming-hero.com/api/words/all`
    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (search) {
                const filteredWords = data.data.filter(word => word.word.toLowerCase().includes(search));
                displayword(filteredWords);
            }
        })
})
//speak your word
function pronounceWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-EN"; // English
    window.speechSynthesis.speak(utterance);
}


loadlesson();
//word_container show word
//https://openapi.programming-hero.com/api/level/5
