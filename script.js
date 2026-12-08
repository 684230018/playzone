
// ระบบค้นหาเกม
const search = document.getElementById("search");
const cards = document.querySelectorAll(".game-card");
const categories = document.querySelectorAll(".category");

let selectedCategory = "all";

function filterGames() {
    const keyword = search.value.toLowerCase();
    let found = 0;

    cards.forEach(card => {
        const name = card.innerText.toLowerCase();
        const category = card.dataset.category;

        const matchName = name.includes(keyword);
        const matchCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        const show = matchName && matchCategory;

        card.style.display = show ? "block" : "none";

        if (show) found++;
    });

    document.getElementById("noResults").hidden =
        found !== 0;
}

search.addEventListener("input", filterGames);

categories.forEach(button => {
    button.addEventListener("click", () => {
        categories.forEach(item =>
            item.classList.remove("active")
        );

        button.classList.add("active");
        selectedCategory = button.dataset.category;
        filterGames();
    });
});

// ระบบเปิดและปิดเกม
const modal = document.getElementById("gameModal");
const gameArea = document.getElementById("gameArea");
const gameTitle = document.getElementById("gameTitle");

function openGame(type) {
    modal.style.display = "flex";

    if (type === "guess") {
        startGuessGame();
    }

    if (type === "click") {
        startClickGame();
    }

    if (type === "memory") {
        startMemoryGame();
    }
}

function closeGame() {
    modal.style.display = "none";
    gameArea.innerHTML = "";
}

modal.addEventListener("click", event => {
    if (event.target === modal) closeGame();
});

// เกมทายตัวเลข
function startGuessGame() {
    let answer = Math.floor(Math.random() * 10) + 1;

    gameTitle.innerText = "🔢 เกมทายตัวเลข";

    gameArea.innerHTML = `
        <p>ทายตัวเลขตั้งแต่ 1 ถึง 10</p>
        <input id="guessInput" type="number"
            min="1" max="10" placeholder="ใส่ตัวเลข">
        <button onclick="checkGuess()">ตรวจคำตอบ</button>
        <p id="guessResult"></p>
    `;

    window.checkGuess = function() {
        const value = Number(
            document.getElementById("guessInput").value
        );

        const result = document.getElementById("guessResult");

        if (value < 1 || value > 10 || !Number.isInteger(value)) {
            result.innerText = "กรุณาใส่เลข 1-10";
        } else if (value === answer) {
            result.innerText = "🎉 ถูกต้อง เก่งมาก!";
        } else if (value < answer) {
            result.innerText = "ลองเลขที่มากกว่านี้!";
        } else {
            result.innerText = "ลองเลขที่น้อยกว่านี้!";
        }
    };
}

// เกมคลิกให้ไว
function startClickGame() {
    let score = 0;
    let time = 10;
    let running = false;
    let timer;

    gameTitle.innerText = "⚡ เกมคลิกให้ไว";

    gameArea.innerHTML = `
        <h2 id="score">คะแนน: 0</h2>
        <h3 id="time">เวลา: 10 วินาที</h3>
        <button id="startClick">เริ่มเกม</button>
        <button id="clickButton" disabled>คลิกเลย!</button>
        <p id="clickResult"></p>
    `;

    document.getElementById("startClick").onclick = () => {
        if (running) return;

        score = 0;
        time = 10;
        running = true;

        document.getElementById("score").innerText =
            "คะแนน: 0";

        document.getElementById("clickResult").innerText = "";

        document.getElementById("clickButton").disabled = false;

        timer = setInterval(() => {
            time--;

            document.getElementById("time").innerText =
                "เวลา: " + time + " วินาที";

            if (time <= 0) {
                clearInterval(timer);
                running = false;

                document.getElementById("clickButton").disabled = true;

                document.getElementById("clickResult").innerText =
                    "หมดเวลา! คุณได้ " + score + " คะแนน";
            }
        }, 1000);
    };

    document.getElementById("clickButton").onclick = () => {
        if (!running) return;

        score++;

        document.getElementById("score").innerText =
            "คะแนน: " + score;
    };
}

// เกมฝึกสมอง
function startMemoryGame() {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;

    gameTitle.innerText = "🧠 เกมฝึกสมอง";

    gameArea.innerHTML = `
        <h2>${a} + ${b} = ?</h2>
        <input type="number" id="memoryAnswer"
            placeholder="คำตอบ">
        <button onclick="checkMemory()">ตอบ</button>
        <p id="memoryResult"></p>
        <button onclick="startMemoryGame()">โจทย์ใหม่</button>
    `;

    window.checkMemory = function() {
        const answer = Number(
            document.getElementById("memoryAnswer").value
        );

        document.getElementById("memoryResult").innerText =
            answer === a + b
            ? "🎉 ถูกต้อง!"
            : "❌ ยังไม่ถูก ลองอีกครั้ง";
    };
}
