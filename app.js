let userScore=0;
let compScore=0;
const choices = document.querySelectorAll('.choice');
const msg = document.querySelector('#msg');
const user = document.querySelector('#user-score');
const comp = document.querySelector('#comp-score');

const genCompChoice = () =>{
  const options = ['rock', 'paper', 'scissors'];
  const random = Math.floor(Math.random() * 3);
  return options[random];
};

const drawGame = () => {
  msg.innerText= "It was a draw";
  msg.style.backgroundColor = 'rgb(18, 18, 33)';
};

const showWinner = (userWin, userChoice, compChoice) =>{
  if(userWin){
    userScore++;
    user.innerText = userScore;
    msg.innerText= `You win! ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = 'green';
  }
  else{
    compScore++;
    comp.innerText = compScore;
    msg.innerText= `You lose. ${compChoice} beats ${userChoice}`;
    msg.style.backgroundColor = 'red';
  }
};
const game =(userChoice) =>{
  const compChoice = genCompChoice();

  if(userChoice === compChoice){
    drawGame();
  }
  else{
    let userWin = true;
    if(userChoice === 'rock') {
      userWin = compChoice === 'paper'? false : true;
    }
    else if( userChoice === 'paper') {
      userWin = compChoice === 'scissors'? false : true;
    }
    else{
      userWin = compChoice === 'rock'? false : true;
    }
    showWinner(userWin,userChoice, compChoice);
  }
};

choices.forEach((choice) =>{
  choice.addEventListener('click', () =>{
    const userChoice = choice.getAttribute('id');
    game(userChoice);
  });
});