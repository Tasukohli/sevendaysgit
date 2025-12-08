const compliments = [
    "You are amazing 🌟",
    "Your creativity is inspiring!",
    "You have a bright future ✨",
    "You make things better 💖",
    "You’re improving every day!",
    "Your smile makes the world nicer 😊"
];

function giveCompliment() {
    const random = Math.floor(Math.random() * compliments.length);
    document.getElementById("output").innerText = compliments[random];
}
