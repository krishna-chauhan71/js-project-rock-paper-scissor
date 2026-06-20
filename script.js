let userscore = 0;
let computerscore =0;

const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userscorepara = document.querySelector("#user-score");
const computerscorepara = document.querySelector("#computer-score");

const gencomputerchoice = () =>{
    const option = ["rock","paper","scissor"];
   const randomindx = Math.floor( Math.random()*3);
   return option[randomindx];
    //rock paper scissor
};

const drawgame = () =>{
    console.log("game was draw");
    msg.innerText = "Game was draw play again!";
    msg.style.backgroundColor = "blue";
};
const showwinner = (userwin) =>{
    if(userwin){
        userscore++;
        userscorepara.innerText = userscore;
        console.log("user win!");
        msg.innerText = "you win!";
        msg.style.backgroundColor = "green";
    }
    else{
        computerscore++;
        computerscorepara.innerText = computerscore;
        console.log("you loss!");
        msg.innerText = "you loss!";
        msg.style.backgroundColor = "red";
    }
}

const playgame = (userchoice) =>{
    console.log("user choice =",userchoice)
    // generate computer choice
    const computerchoice = gencomputerchoice();
    console.log("computer choice=",computerchoice);

    if(userchoice === computerchoice){
        //draw game
        drawgame();
    }
    else{
        let userwin = true;
        if(userchoice === "rock"){
            //computer choose only either paper or scissor
           userwin = computerchoice === "paper" ? false:true;
        }
        else if(userchoice === "paper"){
            //computer choice rock or scissor
            userwin = computerchoice === "scissor" ? false:true;
        }
        else{
            //computer choice rock, scissor
            userwin=computerchoice === "rock" ? false:true;
        }
        showwinner(userwin);
    }
};

choices.forEach((choice) => {
    // console.log(choice);
    choice.addEventListener("click",() =>{
        const userchoice = choice.getAttribute("id")
        // console.log("choice was clicked",userchoice);
        playgame(userchoice);
    });
});
