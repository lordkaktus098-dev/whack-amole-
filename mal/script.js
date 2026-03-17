let poeng = 0;
let tidigjen = 30;
let spilletKjorer = false;
let muldvarpTimer;
let nedtellingTimer;
// TODO: Add hit sound variable here (replace 'assets/hit.mp3' with your sound file path)
const hitSound = new Audio('assets/effect_mixdown.mp3'); // Placeholder: loads effect.mp3 from assets folder - add your .mp3 file there

function visMuldvarp() {
    if (!spilletKjorer) return;
    //fjern alle muldvarper først
    let hull = document.querySelectorAll(".hull");
    hull.forEach(h => h.innerHTML = "");

    //velg ett tilfeldig hull
    let tilfeldig = Math.floor(Math.random() * hull.length);
    hull[tilfeldig].innerHTML = '<img class="mole" src="https://storage.googleapis.com/afs-prod/media/01d45ad7ccf44c979f13465d9e5a8306/2000.jpeg" alt="mole">';

    //set ny timer for neste muldvarp
    muldvarpTimer = setTimeout(visMuldvarp, 800 + Math.random() * 700);
}

function slaa(hull) {
    if (!spilletKjorer) return;
    const mole = hull.querySelector("img[src='https://storage.googleapis.com/afs-prod/media/01d45ad7ccf44c979f13465d9e5a8306/2000.jpeg']");
    if (mole) {
        poeng = poeng + 1;
        document.getElementById("poeng").textContent = poeng;
        // TODO: Play hit sound here
        hitSound.play(); // Placeholder: plays the hit sound from the URL when the mole is hit
        hull.innerHTML = "💥";
        setTimeout(() => hull.innerHTML = "", 300);
    }
}

function nedtelling() {
    tidigjen = tidigjen - 1;
    document.getElementById("tid").textContent = tidigjen;

    if (tidigjen <= 0) {
        gameover();
    } else {
        nedtellingTimer = setTimeout(nedtelling, 1000);
    }
}

function startSpill() {
    // Avbryt eventuelle tidligere spill-timere før vi starter på nytt
    clearTimeout(muldvarpTimer);
    clearTimeout(nedtellingTimer);

    poeng = 0;
    tidigjen = 30;
    spilletKjorer = true;
    document.getElementById("poeng").textContent = 0;
    document.getElementById("tid").textContent = 30;
    visMuldvarp();
    nedtelling();
}

function gameover() {
    spilletKjorer = false;
    clearTimeout(muldvarpTimer);
    clearTimeout(nedtellingTimer);

    let hull = document.querySelectorAll(".hull");
    hull.forEach(h => h.textContent = "");
    alert("Game over! Du fikk " + poeng + " poeng!");
}