let boxes = document.querySelectorAll(".box")
let reset = document.querySelector("#reset")
let wgame = document.querySelector("#wbutton")
let dgame = document.querySelector("#dbutton")
let winmsgcontainer = document.querySelector(".winmsg")
let winmsg = document.querySelector("#wintext")
let drawmsgcontainer = document.querySelector(".drawmsg")
let drawmsg=document.querySelector("#drawtext")

let turnO = true;
const winpattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]

];
const showwinner = (w) =>{
    winmsg.innerText = `Congratulations Winner is ${w}`;
    winmsgcontainer.classList.remove('hide');
    winmsg.style.color = "#FFBA08";

};
const showdraw = (d) =>{
    drawmsg.innerText = 'This is a Draw';
    drawmsgcontainer.classList.remove('hide');
    drawmsg.style.color="#ffba08";

}
const boxdisable = ()=>{
    for(let box of boxes){
        box.disabled = true;

    }
};
const boxenable = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
        box.style.backgroundColor = "white";

    }
};
const resetgame = () =>{
    turnO = true ;
    boxenable();
    winmsgcontainer.classList.add("hide")
    drawmsgcontainer.classList.add("hide");

};
const newmatch = () =>{
    turnO = true ;
    boxenable();
    winmsgcontainer.classList.add("hide");
    drawmsgcontainer.classList.add("hide");


};

const checkwinner = () => {
    let winnerfound = false;

    for (let pattern of winpattern) {
        let position1 = boxes[pattern[0]].innerText;
        let position2 = boxes[pattern[1]].innerText;
        let position3 = boxes[pattern[2]].innerText;

        if (position1 !== "" && position1 === position2 && position2 === position3) {
            boxdisable();
            showwinner(position1);
            winnerfound = true;
            return; 
        }
    }


    let allboxfill = true;
    for (let box of boxes) {
        if (box.innerText === "") {
            allboxfill = false;
            break;
        }
    }

    if (winnerfound==false && allboxfill==true) {
        boxdisable();
        showdraw();
    }
};



boxes.forEach((box) =>{
    box.addEventListener("click", ()=>{
        if(turnO){
            box.innerText = "O"
            box.style.backgroundColor = "#D00000";
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.backgroundColor = "#136F63";           
            turnO = true ;
        }
        box.disabled = true;
    checkwinner();

});

});



wgame.addEventListener("click",()=>{
    newmatch();

});
dgame.addEventListener("click",()=>{
    newmatch();

});

reset.addEventListener("click",()=>{
    resetgame();
});