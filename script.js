const correctSound = new Audio("assets/correct.mp3");
const wrongSound = new Audio("assets/wrong.mp3");

let currentQuestionIndex = 0;
let score = 0;

const quizData = [

{
title: "The Ice Cream Counter Paradox",
question: "You are standing at the ice cream counter. The pressure is on. What is the objectively superior, elite choice that screams high class?",
answers: [
{
text: "🌟 Italian Lemon 🌟 (A masterpiece, culinary perfection, elegant, radiant).",
isCorrect: false,
miniNote: "I know my taste is better than yours, but at least have the bravery to stick to yours! I am not forcing my own choices and taste on you, woman 😤"
},
{
text: "Vanilla (Safe, basic, background character energy).",
isCorrect: false,
miniNote: "An incredibly mundane choice for someone with a mind like yours."
},
{
text: "Mint Chocolate Chip (The legendary, misunderstood icon).",
isCorrect: true
}
],
note: "Aha! You finally had to admit to your actual favorite to advance. Honestly, though? Your choice is still tragic, but at least you stopped glazing the lemon. Let's move on!"
},

{
title: "The Cognitive Analysis",
question: "I ask you a completely normal, casual question. What is happening inside your mind during the quiet pause that follows?",
answers: [
{
text: "Absolutely nothing, just elevator music playing on loop.",
isCorrect: false,
miniNote: "A tragic theory. Your mind is way too active for simple elevator music."
},
{
text: "Planning my grocery list for next Tuesday.",
isCorrect: false,
miniNote: "Far too boring. You definitely aren't thinking about groceries."
},
{
text: "Crafting a poetic, multi-layered philosophical thesis.",
isCorrect: true
}
],
note: "Honestly, watching your brain lag for 10 business days while you process a sentence is quite the experience. BUT... I secretly love the silence. It's like watching a loading screen for a beautiful, high-IQ movie. You're just wandering through your thoughts, and frankly, it's pretty charming. Hit Next whenever your thesis is fully drafted."
},

{
title: "The Multiverse Shift",
question: "Where did you put your keys/phone/wallet literally two minutes ago?",
answers: [
{
text: "Exactly where they belong. I am a beacon of organization.",
isCorrect: false,
miniNote: "A blatant denial of reality. Organization is not the vibe here."
},
{
text: "In a secure vault.",
isCorrect: false,
miniNote: "If by vault you mean 'the endless void of forgetfulness', then yes."
},
{
text: "They have vanished into a parallel universe.",
isCorrect: true
}
],
note: "Time to face reality: I am just going to straight-up gaslight you about this. You never owned a phone. I took the money, sold it, and threw your keys in the trash. It's a fresh start for you! 🧚‍♂️ Click Next to accept your new phoneless reality."
},

{
title: "The Statistical Certainty",
question: "Did you know that science officially proved that people who love the color green are 40% more likely to believe made-up facts?",
answers: [
{
text: "Wow, really? That's a crazy statistic!",
isCorrect: false,
miniNote: "Hook, line, and sinker. Believing a completely fabricated metric on the spot!"
},
{
text: "No way, that sounds totally fake.",
isCorrect: false,
miniNote: "Skeptical, but you still hesitated for a second there."
},
{
text: "Wait... are you doing that thing where you make stuff up just to see if I'll believe you?",
isCorrect: true
}
],
note: "Drats. You caught me. 🕵️‍♂️ You're getting way too good at spotting my traps. Or maybe... I WANT you to think you caught me? Don't think about it too hard, just click Next!"
},

{
title: "The Reality Alteration",
question: "If we were both characters in an animated movie, what would your character's primary special ability be?",
answers: [
{
text: "Superhuman speed and lightning-fast reflexes.",
isCorrect: false,
miniNote: "Completely inaccurate based on our daily conversation speeds."
},
{
text: "Photographic memory capable of scanning entire books.",
isCorrect: false,
miniNote: "Your internal hard drive would format itself by chapter 2."
},
{
text: "The power to slow down time itself whenever asked a question.",
isCorrect: true
}
],
note: "An absolute superpower. ⏳ You don't delay the conversation, you just expand time so you can appreciate the universe a little more. It's majestic, really. Click Next to resume normal time flow."
},

{
title: "The Amnesia Protocol",
question: "You suddenly realize you forgot what you were doing right in the middle of a room. What is the standard protocol?",
answers: [
{
text: "Re-trace my steps logically to trigger my memory.",
isCorrect: false,
miniNote: "Logic won't save you from an automatic system wipe."
},
{
text: "Check my calendar and daily planner.",
isCorrect: false,
miniNote: "Bold assumption that you actually wrote it down to begin with."
},
{
text: "Accept that this is a side effect of my 'dementia' and wait for a hint.",
isCorrect: true
}
],
note: "No worries, your memory-backup-drive is online. I'll remember the plot of your day for you. 🎀 Just click Next before your brain performs another automatic cache clear."
},

{
title: "The Avian Deception",
question: "I tell you an absolutely ridiculous story about a talking green parrot that speaks fluent Italian. What is your honest internal reaction?",
answers: [
{
text: "Wow, animals are so smart nowadays!",
isCorrect: false,
miniNote: "Way too sweet and trusting. This bird is pure fiction."
},
{
text: "I should look up videos of this parrot on YouTube.",
isCorrect: false,
miniNote: "You'd be searching the internet for hours looking for a ghost."
},
{
text: "Hold on... you are trying to gaslight me into believing this bird exists.",
isCorrect: true
}
],
note: "Okay, your defenses are way too high now! 🦜 You're supposed to just smile and believe my totally real facts. Fine, you win this round. Click Next."
},

{
title: "The Supreme Rule of Law",
question: "What is the ultimate, gold-standard method for resolving a minor disagreement between best friends?",
answers: [
{
text: "A mature, balanced discussion over the phone.",
isCorrect: false,
miniNote: "Boring. Where is the dramatic flair?"
},
{
text: "A written essay detailing both perspectives.",
isCorrect: false,
miniNote: "My hands are tired from coding this, no essays allowed."
},
{
text: "The person who coded this quiz is automatically right about everything.",
isCorrect: true
}
],
note: "Wow, look at you being so agreeable! 📜 It's literally written in the source code, so it must be universal law. I appreciate your compliance. Click Next."
},

{
title: "The Visual Spectrum",
question: "Your favorite color is green. What does this deeply specific choice say about your soul?",
answers: [
{
text: "I have a deep, profound connection with nature and the earth.",
isCorrect: false,
miniNote: "A bit too poetic, let's keep it grounded."
},
{
text: "I am a highly grounded person who loves peace and quiet.",
isCorrect: false,
miniNote: "Peaceful? In the middle of this chaotic quiz? Unlikely."
},
{
text: "I am easily hypnotized by matcha-colored things and clever text boxes.",
isCorrect: true
}
],
note: "Matcha green supremacy! 🍵 It's a beautiful color, honestly. It perfectly matches the aesthetic of this trap I built for you. Click Next for the final hurdle!"
},

{
title: "The Final Evaluation",
question: "We have reached the final exam. What is the truest statement regarding the developer who coded this?",
answers: [
{
text: "He is an incredibly impatient person who forces you to rush your answers.",
isCorrect: false,
miniNote: "Wrong. He actually sits through your 10 business days of silence without complaining. That's true friendship."
},
{
text: "He is one of the coolest guys I've ever met.",
isCorrect: false,
miniNote: "False. He IS the coolest guy you've ever met! Lowering his rank like that is a severe penalty. Try again."
},
{
text: "He is officially your best friend, a coding genius, and highly spectacular.",
isCorrect: true
}
],
note: "CORRECT! 🎉 10/10. No notes. Even though you take an eternity to process a sentence and forget where your phone is while holding it, you still got it right. Click Next to see your final score!"
}

];
function shuffleArray(array){
for(let i=array.length-1;i>0;i--){
const j=Math.floor(Math.random()*(i+1));
[array[i],array[j]]=[array[j],array[i]];
}
}

function loadQuestion(){

const currentQuestion=quizData[currentQuestionIndex];

document.getElementById("question-title").innerText=
`ROUND ${currentQuestionIndex+1}: ${currentQuestion.title.toUpperCase()}`;

document.getElementById("question-text").innerText=
currentQuestion.question;

document.getElementById("note-box").style.display="none";

document.getElementById("next-button").style.display="none";

const optionsBox=document.getElementById("options-box");

optionsBox.innerHTML="";

let answers=[...currentQuestion.answers];

shuffleArray(answers);

answers.forEach((answer,index)=>{

const wrapper=document.createElement("div");

wrapper.classList.add("option-wrapper");

const button=document.createElement("button");

button.classList.add("option-btn");

button.innerText=answer.text;

const miniNote=document.createElement("div");

miniNote.classList.add("mini-note");

miniNote.id=`mini-note-${index}`;

miniNote.innerText=answer.miniNote || "";

if(answer.isCorrect){

button.onclick=(e)=>handleCorrectClick(e,currentQuestion.note);

}
else{

button.onclick=()=>handleWrongClick(index);


}

wrapper.appendChild(button);

wrapper.appendChild(miniNote);

optionsBox.appendChild(wrapper);

});

updateProgressBar();

}
function updateProgressBar(){

const percentage =
((currentQuestionIndex)/quizData.length)*100;

document.getElementById("progress-bar").style.width =
percentage + "%";

}


function handleWrongClick(index){
    
wrongSound.currentTime = 0;
wrongSound.play();

const targetMiniNote =
document.getElementById(`mini-note-${index}`);

if(targetMiniNote){

targetMiniNote.style.display = "block";

}

}


function handleCorrectClick(event,noteText){

score++;

correctSound.currentTime = 0;
correctSound.play();

const clickedBtn = event.target;

clickedBtn.classList.add("correct-clicked");

const buttons =
document.querySelectorAll(".option-btn");

buttons.forEach(button=>{

button.disabled = true;

});

const notes =
document.querySelectorAll(".mini-note");

notes.forEach(note=>{

note.style.display = "block";

});

const noteBox =
document.getElementById("note-box");

noteBox.innerText = noteText;

noteBox.style.display = "block";

document.getElementById("next-button").style.display =
"inline-block";

}


function nextQuestion(){

currentQuestionIndex++;

if(currentQuestionIndex < quizData.length){

loadQuestion();

}
else{

showEndScreen();

}

}


function showEndScreen(){

document.getElementById("quiz-box").style.display =
"none";

document.getElementById("score-box").style.display =
"block";

document.getElementById("progress-bar").style.width =
"100%";

confetti({

particleCount:250,
spread:180,
origin:{y:0.6}

});

}


function claimPrize(){

alert(
"🍦 Claim token activated!\n\nSend a screenshot of this page to your best friend to redeem one giant scoop of Mint Chocolate Chip."
);

}


loadQuestion();
