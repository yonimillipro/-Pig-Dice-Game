/*
GAME RULES:

- The game has 2 players, playing in rounds
- In each turn, a player rolls a dice as many times as he whishes. Each result get added to his ROUND score
- BUT, if the player rolls a 1, all his ROUND score gets lost. After that, it's the next player's turn
- The player can choose to 'Hold', which means that his ROUND score gets added to his GLBAL score. After that, it's the next player's turn
- The first player to reach 100 points on GLOBAL score wins the game

*/ 


var scores=[0,0];
var roundScore=0;

var activePlayer=0;
var winner;



 //document.querySelector('#current-'+activePlayer).textContent=Dice;


document.querySelector('.dice').style.display='none';

//document.querySelectorAll('#score-0,#current-0,#score-1,#current-1').textContent='0';

document.getElementById('score-0').textContent='0';
document.getElementById('score-1').textContent='0';
document.getElementById('current-0').textContent='0';
document.getElementById('current-1').textContent='0';

var roll = document.querySelector('.btn-roll');
roll.addEventListener('click',function(){
    
    
  //1.Randome Number
  var Dice = Math.floor(Math.random() * 6 + 1);

  


 //2.Display the result on UI
 var Dice_Img=document.querySelector('.dice');
 Dice_Img.style.display='block';
 Dice_Img.src="dice-"+Dice+".png";

 //3.Update round score 

   if(Dice !== 1){
    
    
    roundScore +=Dice;
    document.querySelector('#current-'+activePlayer).textContent=roundScore;
      
   }

 else{
   // document.getElementById('score-0').textContent=scores[0];
  
  
   activePlayer === 0 ? activePlayer=1: activePlayer=0;
    

        roundScore=0;

           document.getElementById('current-0').textContent='0';
           document.getElementById('current-1').textContent='0';
        
          document.querySelector('.player-0-panel').classList.toggle('active')
          document.querySelector('.player-1-panel').classList.toggle('active')

          document.querySelector('.dice').style.display='none';
    }

})

var Hold = document.querySelector(".btn-hold");
Hold.addEventListener('click',function(){
   

    if(activePlayer===0)
    scores[0]+=roundScore;
    else
    scores[1]+=roundScore;
    
if(scores[0]>=100){
    winner=document.getElementById('name-0');
    winner.textContent='PLAYER-1\nWINS!';
    winner.setAttribute('style','padding:10px;background-color:#555;color:#fff');
   }
    else if(scores[1]>=100){  
        winner=document.getElementById('name-1');
        winner.textContent='PLAYER-2\nWINS!';
        winner.setAttribute('style','padding:10px;background-color:#555;color:#fff');
       
    }
    else{
       
        document.querySelector('.player-0-panel').classList.toggle('active');
        document.querySelector('.player-1-panel').classList.toggle('active');
        
        activePlayer===0 ? activePlayer=1:activePlayer=0;
    }
    
    
   


    document.getElementById('score-0').textContent=scores[0];
    document.getElementById('score-1').textContent=scores[1];
    
        
            
            roundScore=0;
    
      
            
            document.querySelector('.dice').style.display= 'none';

            document.getElementById('current-0').textContent='0';
            document.getElementById('current-1').textContent='0';
    
             
            
  
})


var newGame = document.querySelector('.btn-new');
newGame.addEventListener('click',function(){
 
    scores=[0,0];
    roundScore=0;

    document.querySelector('.dice').style.display='none';
    document.getElementById('score-0').textContent='0';
    document.getElementById('score-1').textContent='0';
    document.getElementById('current-0').textContent='0';
    document.getElementById('current-1').textContent='0';
    
    document.querySelector('.player-0-panel').classList.add('active')

    var play1  = document.getElementById('name-0');
    var play2  = document.getElementById('name-1');
    


      if(play1.hasAttribute('style') ==  true){
          play1.removeAttribute('style')
          document.getElementById('name-0').textContent='PLAYER 1';
    
      }
       else if(play2.hasAttribute('style') == true){
        play2.removeAttribute('style')
        document.getElementById('name-1').textContent='PLAYER 2';
       }
    
})













