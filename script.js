function yes() {
    window.location.href = "yes.html";
}

function no() {
    window.location.href = "no.html";
}

// RUNAWAY NO BUTTON
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 400 - 200;
    const y = Math.random() * 400 - 200;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

function playMusic(){
    document.getElementById("bgm").play();
}

// Auto play after user click anywhere
document.addEventListener("click", function(){
    document.getElementById("bgm").play();
});

setInterval(() => {
    document.getElementById("slideshow").src = images[index];
    index = (index + 1) % images.length;
}, 2000);

