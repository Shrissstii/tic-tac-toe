let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#resetbtn");
let newbtn=document.querySelector("#newbtn");
let msgcontainer=document.querySelector(".msgcontainer");
let msg=document.querySelector("#msg");

let turn0=true;         //playerx,playery
const winPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const resetGame=()=>{
    turn0=true;
    enableBoxes();
    msgcontainer.classList.add("hide");


};
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turn0){ //player 0 turn
           box.innerText="O";
           turn0=false; 
        }
        else{ //player 1 turn
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true; //this makes the value in box constant and doesnt let it change again if clicked
       checkWinner();
    });
});
const disableBoxes=()=>{    //so that the game end after one winner is decided
    for(let box of boxes){
        box.diabled=true;
    }
};
const enableBoxes=()=>{
    for(let box of boxes){
        box.diabled=false;
        box.innerText="";
    }
};
const showWinner=(winner)=>{
    msg.innerText=`Congratulations, Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableBoxes();

};

const checkWinner=()=>{
    for(let pattern of winPatterns){
      
             let pos1Val=boxes[pattern[0]].innerText;
             let pos2Val=boxes[pattern[1]].innerText;
             let pos3Val=boxes[pattern[2]].innerText;
        if(pos1Val!=""&& pos2Val!= "" && pos3Val!=""){
             if(pos1Val==pos2Val && pos2Val==pos3Val){
                showWinner(pos1Val);
             }
        }
    }
}

newbtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click", resetGame);