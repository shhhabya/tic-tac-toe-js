let boxes = document.querySelectorAll(".box");
let rstbtn = document.querySelector("#rst");
let newbtn = document.querySelector("#newbtn");
let turn = true;
let winoverlay = document.querySelector('.contain');
let wintext = document.querySelector("p");
let count = 0;
let isover = false;
let winningPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];
const enableButton = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
    })
}
const disableButton = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    })
}
const resetGame = () => {
    isover = false;
    turn = true;
    enableButton();
    winoverlay.style.display = "none";
    count = 0;
}
const check = () => {
    for (let pattern of winningPattern) {
        let val1 = boxes[pattern[0]].innerText;
        let val2 = boxes[pattern[1]].innerText;
        let val3 = boxes[pattern[2]].innerText;
        if (val1 !== "" && val2 !== "" && val3 !== "") {
            if (val1 === val2 && val2 == val3) {
                wintext.textContent = `Winner ${val1}`;
                winoverlay.style.display = "flex";
                disableButton();
                isover = true;
                return;
            }
        }
    }
}
boxes.forEach((box) => {
    box.addEventListener("click", () => {
            if (turn) {
                box.innerText = "X";
                turn = false;
            }
            else {
                box.innerText = "O";
                turn = true;
            }
            box.disabled = true;
            count++;
            check();
            if(count === 9 && isover === false){
                wintext.textContent = "Draw";
            winoverlay.style.display = "flex";
            disableButton();
            }
    });
});
newbtn.addEventListener("click", resetGame);
rstbtn.addEventListener("click", resetGame);