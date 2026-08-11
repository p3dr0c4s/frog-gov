/* =========================================================
   FROG.GOV — SISTEMA NACIONAL DE ADMINISTRAÇÃO ANFÍBIA
   =========================================================

   JavaScript oficial.

   Se o HTML é o corpo e o CSS é a roupa,
   este arquivo é o cérebro.

   Este script mantém o registro, a lista e o armazenamento
   local dos sapos. Tudo com estilo governamental.
   ========================================================= */

const STORAGE_KEY = "frog_gov_data";

const totalFrogs = document.getElementById("totalFrogs");
const averageIQ = document.getElementById("averageIQ");
const highestJump = document.getElementById("highestJump");
const threatLevel = document.getElementById("threatLevel");

const registerButton = document.getElementById("registerButton");
const randomButton = document.getElementById("randomButton");

const formPanel = document.getElementById("formPanel");
const frogForm = document.getElementById("frogForm");

const closeForm = document.getElementById("closeForm");
const cancelForm = document.getElementById("cancelForm");

const frogList = document.getElementById("frogList");
const emptyState = document.getElementById("emptyState");

const searchInput = document.getElementById("searchInput");

const frogDisplay = document.getElementById("frogDisplay");
const displayName = document.getElementById("displayName");
const displaySpecies = document.getElementById("displaySpecies");
const displayColor = document.getElementById("displayColor");
const displayWeight = document.getElementById("displayWeight");
const displayIQ = document.getElementById("displayIQ");
const displayJump = document.getElementById("displayJump");
const displayThreat = document.getElementById("displayThreat");

const frogName = document.getElementById("frogName");
const frogSpecies = document.getElementById("frogSpecies");
const frogColor = document.getElementById("frogColor");
const frogWeight = document.getElementById("frogWeight");
const frogIQ = document.getElementById("frogIQ");
const frogJump = document.getElementById("frogJump");

let frogs = [];

function loadFrogs() {
    const savedFrogs = localStorage.getItem(STORAGE_KEY);
    if (!savedFrogs) {
        return [];
    }

    try {
        return JSON.parse(savedFrogs);
    } catch (error) {
        console.error("O banco nacional de sapos explodiu:", error);
        return [];
    }
}

function saveFrogs() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(frogs));
}

function generateId() {
    if (window.crypto && window.crypto.randomUUID) {
        return window.crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function setFormVisibility(isOpen) {
    formPanel.classList.toggle("hidden", !isOpen);
    formPanel.setAttribute("aria-hidden", String(!isOpen));
    registerButton.setAttribute("aria-expanded", String(isOpen));

    if (isOpen) {
        frogName.focus();
    } else {
        frogForm.reset();
    }
}

function openForm() {
    setFormVisibility(true);
}

function closeFormPanel() {
    setFormVisibility(false);
}

function calculateThreat(frog) {
    const score = frog.iq + frog.weight / 100 + frog.jump * 10;

    if (score >= 100) {
        return "EXTREMA";
    }

    if (score >= 70) {
        return "ALTA";
    }

    if (score >= 40) {
        return "MODERADA";
    }

    return "BAIXA";
}

function getThreatEmoji(threat) {
    switch (threat) {
        case "EXTREMA":
            return "☢️";
        case "ALTA":
            return "⚠️";
        case "MODERADA":
            return "🟡";
        default:
            return "🟢";
    }
}

function getThreatScore(threat) {
    switch (threat) {
        case "EXTREMA":
            return 4;
        case "ALTA":
            return 3;
        case "MODERADA":
            return 2;
        default:
            return 1;
    }
}

function sanitizeNumber(value) {
    const number = Number(value);
    return Number.isFinite(number) ? number : 0;
}

function isValidFrog(frog) {
    return (
        frog.name &&
        frog.species &&
        frog.color &&
        frog.weight > 0 &&
        frog.iq >= 0 &&
        frog.jump >= 0
    );
}

function registerFrog(event) {
    event.preventDefault();

    const frog = {
        id: generateId(),
        name: frogName.value.trim(),
        species: frogSpecies.value.trim(),
        color: frogColor.value.trim(),
        weight: sanitizeNumber(frogWeight.value),
        iq: sanitizeNumber(frogIQ.value),
        jump: sanitizeNumber(frogJump.value)
    };

    if (!isValidFrog(frog)) {
        alert("Por favor, preencha todos os campos corretamente.");
        return;
    }

    frogs.unshift(frog);
    saveFrogs();
    renderAll();
    showFrog(frog);
    closeFormPanel();
    console.log("🐸 NOVO SAPO REGISTRADO:", frog);
}

function showFrog(frog) {
    const threat = calculateThreat(frog);
    const emoji = getThreatEmoji(threat);

    displayName.textContent = frog.name;
    displaySpecies.textContent = frog.species;
    displayColor.textContent = frog.color;
    displayWeight.textContent = `${frog.weight}g`;
    displayIQ.textContent = frog.iq;
    displayJump.textContent = `${frog.jump}m`;
    displayThreat.textContent = `${emoji} AMEAÇA ${threat}`;

    frogDisplay.classList.remove("hidden");
    frogDisplay.scrollIntoView({ behavior: "smooth", block: "center" });
}

function generateRandomFrog() {
    const names = [
        "Roberto",
        "Cláudio",
        "Jorge",
        "Osvaldo",
        "Márcio",
        "Toninho",
        "Fernando",
        "Geraldo",
        "Cleiton",
        "Wellington",
        "Valdemar",
        "Pindamonhangaba"
    ];

    const species = [
        "Sapo-cururu",
        "Sapo-boi",
        "Perereca-verde",
        "Sapo-de-jardim",
        "Sapo-gigante",
        "Sapo-misterioso",
        "Sapo-administrativo"
    ];

    const colors = [
        "Verde",
        "Verde escuro",
        "Marrom",
        "Verde radioativo",
        "Azul suspeito",
        "Amarelo",
        "Cor de imposto"
    ];

    const frog = {
        id: generateId(),
        name: randomItem(names),
        species: randomItem(species),
        color: randomItem(colors),
        weight: randomNumber(100, 1500),
        iq: randomNumber(1, 120),
        jump: Number((randomNumber(5, 50) / 10).toFixed(1))
    };

    frogs.unshift(frog);
    saveFrogs();
    renderAll();
    showFrog(frog);
    console.log("🎲 O GERADOR PRODUZIU:", frog);
}

function randomItem(array) {
    const index = Math.floor(Math.random() * array.length);
    return array[index];
}

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function escapeHTML(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function renderFrogs(searchTerm = "") {
    frogList.innerHTML = "";

    const filteredFrogs = frogs.filter(frog => {
        const search = searchTerm.toLowerCase();
        return (
            frog.name.toLowerCase().includes(search) ||
            frog.species.toLowerCase().includes(search) ||
            frog.color.toLowerCase().includes(search)
        );
    });

    if (filteredFrogs.length === 0) {
        frogList.appendChild(emptyState);
        return;
    }

    filteredFrogs.forEach(frog => {
        const item = document.createElement("div");
        item.className = "frog-item";
        item.dataset.id = frog.id;

        const threat = calculateThreat(frog);
        const emoji = getThreatEmoji(threat);

        item.innerHTML = `
            <div class="frog-info">
                <div class="frog-avatar" aria-hidden="true">🐸</div>
                <div>
                    <div class="frog-name">${escapeHTML(frog.name)}</div>
                    <div class="frog-species">${escapeHTML(frog.species)}</div>
                </div>
            </div>
            <div class="frog-meta">
                <span>🧠 QI ${frog.iq}</span>
                <span>🦵 ${frog.jump}m</span>
                <span>${emoji} ${threat}</span>
                <button class="delete-button" data-id="${frog.id}" title="Excluir sapo" type="button">🗑️</button>
            </div>
        `;

        frogList.appendChild(item);
    });
}

function deleteFrog(id) {
    const frog = frogs.find(frog => frog.id === id);
    if (!frog) {
        return;
    }

    const confirmed = confirm(
        `Tem certeza que deseja excluir ${frog.name}?

O Ministério não se responsabiliza pelo desaparecimento do anfíbio.`
    );

    if (!confirmed) {
        return;
    }

    frogs = frogs.filter(frog => frog.id !== id);
    saveFrogs();
    renderAll();
    frogDisplay.classList.add("hidden");
    console.log("🗑️ SAPO REMOVIDO:", frog.name);
}

function updateStats() {
    const total = frogs.length;
    totalFrogs.textContent = total;

    if (total === 0) {
        averageIQ.textContent = "0";
        highestJump.textContent = "0m";
        threatLevel.textContent = "BAIXA";
        return;
    }

    const totalIQ = frogs.reduce((sum, frog) => sum + frog.iq, 0);
    averageIQ.textContent = Math.round(totalIQ / total);

    const highest = Math.max(...frogs.map(frog => frog.jump));
    highestJump.textContent = `${highest}m`;

    const averageThreat = frogs
        .map(frog => getThreatScore(calculateThreat(frog)))
        .reduce((sum, score) => sum + score, 0) / total;

    if (averageThreat >= 4) {
        threatLevel.textContent = "EXTREMA";
    } else if (averageThreat >= 3) {
        threatLevel.textContent = "ALTA";
    } else if (averageThreat >= 2) {
        threatLevel.textContent = "MODERADA";
    } else {
        threatLevel.textContent = "BAIXA";
    }
}

function renderAll() {
    renderFrogs(searchInput.value);
    updateStats();
}

function init() {
    frogs = loadFrogs();
    setFormVisibility(false);
    renderAll();
}

registerButton.addEventListener("click", openForm);
closeForm.addEventListener("click", closeFormPanel);
cancelForm.addEventListener("click", closeFormPanel);
frogForm.addEventListener("submit", registerFrog);
randomButton.addEventListener("click", generateRandomFrog);
searchInput.addEventListener("input", () => renderFrogs(searchInput.value));

frogList.addEventListener("click", event => {
    const deleteButton = event.target.closest(".delete-button");
    if (deleteButton) {
        deleteFrog(deleteButton.dataset.id);
        return;
    }

    const item = event.target.closest(".frog-item");
    if (item && item.dataset.id) {
        const frog = frogs.find(frog => frog.id === item.dataset.id);
        if (frog) {
            showFrog(frog);
        }
    }
});

init();
