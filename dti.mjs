const outfits = [
    {
        image: "outfits/IMG_0434.PNG",
        theme: "Anime",
        date: "September 6th, 2024",
        note: "Idk what I was going for tbh..."
    },

    {
        image: "outfits/IMG_0489.PNG",
        theme: "Douyin",
        date: "September 22nd, 2024",
        note: "This was pretty cute I think"
    },
];

let currentPage = 0;

const fitpic = document.getElementById("fitpic");
const theme = document.getElementById("theme");
const date = document.getElementById("date");
const note = document.getElementById("note");

const backbutton = document.getElementById("backbutton");
const forwardbutton = document.getElementById("forwardbutton");

function showOutfit() {
    fitpic.src = outfits[currentPage].image;

    theme.textContent = "Theme: " + outfits[currentPage].theme;
    date.textContent = "Date: " + outfits[currentPage].date;
    note.textContent = "Note: " + outfits[currentPage].note;
}

forwardbutton.addEventListener("click", function() {
    if (currentPage < outfits.length - 1) {
        currentPage++;
        showOutfit();
    }
});

backbutton.addEventListener("click", function() {
    if (currentPage > 0) {
        currentPage--;
        showOutfit();
    }
});

showOutfit();