let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");


const genCompChoice =() => {
   const option=["rock","paper","scissors"];
   const randomIdx=Math.floor(Math.random() *3);
   return option[randomIdx];
};
const drawGame = () =>{
   msg.innerText="game was draw play again.";
   msg.style.backgroundColor="blue";
}
const showWinner = (userWin)=>{
     if(userWin){
      msg.innerText="you win! ";
      msg.style.backgroundColor="green";
      userScore++;
      userScorePara.innerText=userScore;
     }else{
      msg.innerText="you lost! ";
      msg.style.backgroundColor="red";
      compScore++;
      compScorePara.innerText=compScore;
     }
   };

const playGame=(userChoice)=>{
   console.log("userChoice=",userChoice);
   //generate computer choice ->modular way
   const compChoice=genCompChoice();
   console.log("compChoice=",compChoice);

   if(userChoice==compChoice){
      drawGame();
   }
   else{
      let userWin=true;
      if(userChoice==="rock"){
        userWin=compChoice==="paper"?false:true;
      }else if(userChoice==="paper"){
        userWin= compChoice==="scissors"?false:true;
      }else{
         userWin=compChoice==="rock"?false:true;
      }
      showWinner(userWin);
   
      
   }
};

choices.forEach((choice)=>{  
choice.addEventListener("click",()=>{
  const userChoice=choice.getAttribute("id");
    playGame(userChoice);
 });
});