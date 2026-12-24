
let btnShuffle = document.getElementById("btnSort");

let countDiv = document.getElementById("spSortCount");

let sortCount = parseInt(countDiv.innerHTML);

let txtInput = document.getElementById("txtInput");

let dvOutput = document.getElementById("dvOutput");

let dvEmpty = document.getElementById("dvEmpty");

let olList = document.getElementById("olList");

let listArray = [];

let btnCopy = document.getElementById("btnCopy");

updateListArray();

function toggleShuffleButton() {

    btnShuffle.hidden = listArray.length < 2;

}

function toggleCopyButton() {

    btnCopy.hidden = listArray.length == 0;

}

function toggleEmptyDiv() {

    dvEmpty.hidden = listArray.length > 0;

    olList.hidden = !dvEmpty.hidden;

}

function countSorts() {

    sortCount += 1;

    countDiv.innerHTML = sortCount;

}

function updateListArray() {

    let inputString = txtInput.value;

    listArray = inputString
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line !== "");

    toggleShuffleButton();

    toggleCopyButton();

    toggleEmptyDiv();

    printListArray();

}

function printListArray() {

    let totalItems = listArray.length;

    let fragment = document.createDocumentFragment();

    document.getElementById("olList").innerHTML = "";

    if (totalItems > 0) {

        for (let k = 0; k < totalItems; k++) {

            const li = document.createElement("li");

            li.textContent = listArray[k];

            fragment.appendChild(li);

        }

        document.querySelector("#olList").appendChild(fragment);

    }

}

function resetAllInputs() {

    const confirmReset = confirm(
        "Are you sure?\n This action cannot be undone.",
    );

    if (confirmReset) {

        window.location.reload();

    }

}

function clearAllInputs() {
    
    const confirmClear = confirm(
        "Are you sure?\n This will empty the list and cannot be undone.",
    );

    if (confirmClear) {

        sortCount = 0;

        spSortCount.innerHTML = sortCount;

        txtInput.value = "";

        listArray = [];

        updateListArray();

    }
}

function sortArray() {

    listArray = shuffleArray(listArray);

    printListArray();

    countSorts();

}

function shuffleArray(array) {

    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; // Swap elements

    }

    return shuffled;

}

async function copyListArray() {

    let copyString = formatCopyText(listArray);

    try {

        await navigator.clipboard.writeText(copyString);

        alert("List copied!");
        
    } catch (err) {

        console.error("Failed to copy text:", err);

    }

}

function formatCopyText(array) {

    let copyString = "";

    for (let k = 0; k < array.length; k++) {

        copyString = copyString + array[k];

        if (k != array.length - 1) {

        copyString = copyString + "\n";

        }

    }

    console.log(copyString);

    return copyString;

}
