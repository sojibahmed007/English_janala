//https://openapi.programming-hero.com/api/levels/all
const loadlesson = () => {
    const url = "https://openapi.programming-hero.com/api/levels/all"
    fetch(url)
        .then(res => res.json())
        .then(data => displaylesson(data))
}

const loadword = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
        .then(res => res.json())
        .then(data => displayword(data.data))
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
      <button onclick="loadword(${level.level_no})" class="btn btn-outline btn-primary"><i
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
        <div class="col-span-1 md:col-span-3 lg:col-span-4 text-center py-10">
            <h2 class="text-2xl font-bold text-gray-500">No Data Found</h2>
            <p class="text-gray-400">Please select another lesson.</p>
        </div>
        `;
        return;
    }
    //2.for each loop through all
    words.forEach(word => {
        const card = document.createElement("div")
        card.innerHTML = `
       <div>
                <div class="bg-white  py-10 px-5 rounded-lg shadow-lg text-center">
                    <h2 class="text-2xl mt-2 font-bold">${word.word}</h2>
                    <p class="text-gray-500 mt-2">Pronounciation</p>
                    <h2 class="font-bangla mt-2 text-xl">${word.meaning} / ${word.pronunciation}</h2>
                    <div class="flex justify-between items-center mt-5">
                        <button class="btn border-none bg-[#E8F4FF] btn-active btn-info"
                            aria-label="More Information"><i class="fa-solid text-primary fa-circle-info"></i> </button>
                        <button class="btn border-none bg-[#E8F4FF] btn-active btn-info"
                            aria-label="Listen to Pronunciation"><i class="fa-solid text-primary fa-volume-high"></i>
                        </button>
                    </div>

                </div>
            </div>
        `
        wordContainer.appendChild(card)

    });

}

loadlesson();
//word_container show word
//https://openapi.programming-hero.com/api/level/5
