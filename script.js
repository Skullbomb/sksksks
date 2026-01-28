// ----------------------------
// NAME VALIDATION + RUNAWAY BUTTON
// ----------------------------
function enterSite() {
    const nameInput = document.getElementById("herName").value.trim().toLowerCase();
    const enterBtn = document.getElementById("enterBtn");

    const validNames = ["nasira", "noori", "noorii", "nooriii", "alpha", "sigma"];

    if (!validNames.includes(nameInput)) {
        moveButton(enterBtn);
        return;
    }

    if (["nasira", "noori", "noorii", "nooriii"].includes(nameInput)) {
        alert("YIPEEEEEE 🎉🎉");
    }

    if (nameInput === "sigma") {
        alert("YESS QUEEENNNN 👑🔥🔥");
    }

    if (nameInput === "alpha") {
        alert("DAMN OKAYYYY 🐺🔥");
    }

    document.getElementById("intro-screen").style.display = "none";
    document.getElementById("main-content").classList.remove("hidden");
}

function moveButton(btn) {
    const x = Math.random() * (window.innerWidth - 200);
    const y = Math.random() * (window.innerHeight - 200);

    btn.style.position = "absolute";
    btn.style.left = x + "px";
    btn.style.top = y + "px";
}



// ----------------------------
// SHOW BOUQUET + GIF
// ----------------------------
// ----------------------------
// RANDOM BOUQUET GENERATOR
// ----------------------------
function showBouquet() {
    const bouquet = document.getElementById("bouquet");
    bouquet.classList.remove("hidden");

    const heads = [
        `🌸🌷🌹🌺🌼🌸🌷🌹🌺🌼<br>
         🌺🌼🌸🌷🌹🌺🌼🌸🌷🌹<br>
         🌹🌸🌷🌺🌼🌹🌸🌷🌺🌼`,

        `🌺🌸🌺🌸🌺<br>
         🌼🌷🌹🌷🌼<br>
         🌸🌺🌸🌺🌸`,

        `🌸🌷🌼🌺🌹🌸<br>
         🌺🌹🌸🌷🌼🌺`,

        `🌸🌸🌺🌺🌸🌸<br>
         🌺🌼🌼🌼🌺<br>
         🌸🌸🌺🌺🌸🌸`,

        `🌷🌹🌷🌹🌷<br>
         🌺🌸🌺🌸🌺<br>
         🌷🌹🌷🌹🌷`,

        `🌸🌷🌹🌺🌼<br>
         🌺🌼🌺🌼🌺<br>
         🌹🌸🌹🌸🌹`
    ];

    // Choose random shape
    const randomShape = heads[Math.floor(Math.random() * heads.length)];

    // Replace the flower head
    bouquet.querySelector(".bouquet-head").innerHTML = randomShape;

    // Make GIF appear
    document.getElementById("gifContainer").classList.remove("hidden");
}




// ----------------------------
// TRASH BOX SHRINK
// ----------------------------
let trashClicks = 0;

function shrinkTrashBox() {
    const box = document.getElementById("trash-box");
    trashClicks++;

    box.style.transform = `scale(${1 - trashClicks * 0.15})`;

    if (trashClicks >= 6) {
        box.style.opacity = "0";
        setTimeout(() => box.style.display = "none", 600);
    }
}
function openPresents() {
    document.getElementById("main-content").classList.add("hidden");
    document.getElementById("presents-page").classList.remove("hidden");
}

function closePresents() {
    document.getElementById("presents-page").classList.add("hidden");
    document.getElementById("main-content").classList.remove("hidden");
}
// ----------------------------
// PRESENT CLICK ORDER SEQUENCE
// ----------------------------
let presentClickCount = 0;

function presentClicked() {
    presentClickCount++;

    if (presentClickCount === 1) {
        alert("okeieie ITS COMING 😭💗");
    } else if (presentClickCount === 2) {
        alert("aapne order kiya hein 😭🔥");
    } else if (presentClickCount === 3) {
        alert("girll have sabrr 😪😪😪");
    } else {
        alert("finee aur leloo ISKSKSK 😭💗");
    }
}
