function saveMood() {
    const mood = document.getElementById("moodSelect").value;
    const moods = JSON.parse(localStorage.getItem("moods")) || [];

    moods.push(mood);
    localStorage.setItem("moods", JSON.stringify(moods));

    displayMoods();
}

function displayMoods() {
    const moods = JSON.parse(localStorage.getItem("moods")) || [];
    const list = document.getElementById("moodList");

    list.innerHTML = "";

    moods.forEach((mood, index) => {
        list.innerHTML += `
            <div class="card">
                ${mood}
                <button class="btn" style="float:right;" onclick="removeMood(${index})">❌</button>
            </div>
        `;
    });
}

function removeMood(i) {
    const moods = JSON.parse(localStorage.getItem("moods")) || [];
    moods.splice(i, 1);
    localStorage.setItem("moods", JSON.stringify(moods));
    displayMoods();
}

displayMoods();
