'use strict';

//getting score for the two players 
const score0=document.getElementById("score--0")
const currentScore0=document.getElementById("current--0")
const player0=document.querySelector(".player--0")
const player1=document.querySelector(".player--1")
const score1=document.getElementById("score--1")
const currentScore1=document.getElementById("current--1")
score0.textContent=0
score1.textContent=0

// diceiamge that contains the image og the dice 
const diceImage=document.querySelector(".dice")
diceImage.classList.add("hidden")

//we need to know what is the active player to add current score to him 
let currentScore=0
let activePlayer=0

//make the variable responsible for not continue game when it is over
let isPlaying=true

//getting the three btn 
const btnNew=document.querySelector(".btn--new")
const btnRoll=document.querySelector(".btn--roll")
const btnHold=document.querySelector(".btn--hold")

const switchPlayer=function(){
    document.getElementById(`current--${activePlayer}`).textContent=0
            currentScore=0
            activePlayer=activePlayer===0? 1:0;
            player0.classList.toggle('player--active')
            player1.classList.toggle('player--active')
}


//the function below for roll btn 
btnRoll.addEventListener(
    'click',function(){
        if (isPlaying){
        //first step to generate random number between 1 and 6
        const dice=Math.trunc(Math.random()*6)+1
        //second step to display the dice images based on
        //number of dice 
        diceImage.classList.remove('hidden')
        diceImage.src=`dice-${dice}.png `
        //third step to add the score to the current 
        if(dice!==1){
            currentScore+=dice
            //here we need to select the score based on activePlayer 
            //so we make documenent.getelemenetbyid using activepalyer and in else below we wil change the vale of it 
            document.getElementById(`current--${activePlayer}`).textContent=currentScore
            // currentScore0.textContent=currentScore
        }
        else{
            //if dice equal 1 switch players 
            switchPlayer()
        }
    }
    }
)

//we will store scores for the two players in a array 
let scores=[0,0]

btnHold.addEventListener(
    'click',function(){
        if(isPlaying){
        //1-take the current score and store it in the holding one 
        scores[activePlayer]+=currentScore  
        document.getElementById(`score--${activePlayer}`).textContent=scores[activePlayer]
        //2-make condition for knowing if one of the two players win or not 
        if(scores[activePlayer]>=20){
            isPlaying=false
            document.querySelector(`.player--${activePlayer}`).classList.add("player--winner")
            document.querySelector(`.player--${activePlayer}`).classList.remove("player--active")
        }
        //3-switching the players after pressing it 
        else{
            switchPlayer()
        }
    }
}
)

//this part responsible for new game btn 
const intial=function(){
    currentScore=0
    activePlayer=0
    scores=[0,0]
    isPlaying=true
    score0.textContent=0
    score1.textContent=0
    currentScore0.textContent=0
    currentScore1.textContent=0
    diceImage.classList.add("hidden")
    player0.classList.remove("player--winner")
    player1.classList.remove("player--winner")
    player0.classList.add("player--active")
    player1.classList.remove("player--active")
}
//event on click new game btn
btnNew.addEventListener(
    'click',intial
)