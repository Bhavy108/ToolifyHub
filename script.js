// ===== Scroll Reveal =====
const cards = document.querySelectorAll('.card');
function scrollReveal(){
  const triggerBottom = window.innerHeight/5*4;
  cards.forEach(card=>{
    const cardTop = card.getBoundingClientRect().top;
    if(cardTop<triggerBottom){
      card.classList.add('show');
    }
  });
}
window.addEventListener('scroll',scrollReveal);
scrollReveal();

// ===== Calculator =====
function calcResult(){
  let val = document.getElementById('calcInput').value;
  try{document.getElementById('calcOutput').innerText = "Result: " + eval(val);}
  catch(e){document.getElementById('calcOutput').innerText = "Invalid Expression";}
}

// ===== Scientific Calculator =====
function sciCalc(){
  let val = document.getElementById('sciInput').value;
  try{
    let result = Function('"use strict";return ('+val+')')();
    document.getElementById('sciOutput').innerText = "Result: "+result;
  }catch(e){document.getElementById('sciOutput').innerText="Invalid Expression";}
}

// ===== Age Calculator =====
function calcAge(){
  let dob = new Date(document.getElementById('dob').value);
  if(dob=="Invalid Date"){document.getElementById('ageOutput').innerText="Select valid date"; return;}
  let diff = Date.now() - dob.getTime();
  let ageDate = new Date(diff);
  let age = Math.abs(ageDate.getUTCFullYear() - 1970);
  document.getElementById('ageOutput').innerText = "Age: "+age+" years";
}

// ===== BMI Calculator =====
function calcBMI(){
  let w = parseFloat(document.getElementById('bmiWeight').value);
  let h = parseFloat(document.getElementById('bmiHeight').value)/100;
  if(isNaN(w)||isNaN(h)||h===0){document.getElementById('bmiOutput').innerText="Enter valid values";return;}
  let bmi = (w/(h*h)).toFixed(2);
  document.getElementById('bmiOutput').innerText="BMI: "+bmi;
}

// ===== Unit Converter =====
function convertUnit(){
  let value = parseFloat(document.getElementById('unitValue').value);
  let from = document.getElementById('unitFrom').value;
  let to = document.getElementById('unitTo').value;
  if(isNaN(value)){document.getElementById('unitOutput').innerText="Enter valid number"; return;}
  let mValue = value;
  if(from==='cm') mValue = value/100;
  if(from==='km') mValue = value*1000;
  if(to==='cm') mValue = mValue*100;
  if(to==='m') mValue = mValue;
  if(to==='km') mValue = mValue/1000;
  document.getElementById('unitOutput').innerText = "Result: "+mValue;
}

// ===== Currency Converter (Static rates example) =====
function convertCurrency(){
  let value = parseFloat(document.getElementById('currencyValue').value);
  let from = document.getElementById('currencyFrom').value;
  let to = document.getElementById('currencyTo').value;
  if(isNaN(value)){document.getElementById('currencyOutput').innerText="Enter valid number"; return;}
  let rates = {USD:1, EUR:0.92, INR:83}; // static example, can replace API
  let result = value/rates[from]*rates[to];
  document.getElementById('currencyOutput').innerText="Result: "+result.toFixed(2)+" "+to;
}

// ===== Loan / Mortgage =====
function calcLoan(){
  let P = parseFloat(document.getElementById('loanAmount').value);
  let R = parseFloat(document.getElementById('loanRate').value)/1200;
  let N = parseFloat(document.getElementById('loanYears').value)*12;
  if(isNaN(P)||isNaN(R)||isNaN(N)){document.getElementById('loanOutput').innerText="Enter valid values"; return;}
  let EMI = (P*R*Math.pow(1+R,N))/(Math.pow(1+R,N)-1);
  document.getElementById('loanOutput').innerText="EMI: "+EMI.toFixed(2);
}

// ===== Text Case Converter =====
function convertText(type){
  let txt = document.getElementById('textInput').value;
  if(type==='upper') document.getElementById('textOutput').innerText=txt.toUpperCase();
  if(type==='lower') document.getElementById('textOutput').innerText=txt.toLowerCase();
  if(type==='capitalize') document.getElementById('textOutput').innerText=txt.replace(/\b\w/g,l=>l.toUpperCase());
}

// ===== Word Counter =====
function countWords(){
  let txt = document.getElementById('wordInput').value.trim();
  let words = txt.length===0 ? 0 : txt.split(/\s+/).length;
  document.getElementById('wordOutput').innerText="Word Count: "+words;
}

// ===== Dice Roller / Coin Toss =====
function rollDice(){
  let val = Math.floor(Math.random()*6)+1;
  document.getElementById('diceOutput').innerText="Dice: "+val;
}
function tossCoin(){
  let val = Math.random()<0.5?"Heads":"Tails";
  document.getElementById('diceOutput').innerText="Coin: "+val;
}

// ===== Password Generator =====
function generatePassword(){
  let len = parseInt(document.getElementById('passLength').value);
  if(isNaN(len)||len<4||len>50){document.getElementById('passOutput').innerText="Enter 4-50"; return;}
  let chars="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
  let pass="";
  for(let i=0;i<len;i++){pass+=chars.charAt(Math.floor(Math.random()*chars.length));}
  document.getElementById('passOutput').innerText=pass;
}

// ===== Random Quote =====
const quotes = [
  "Do what you love.","Keep it simple.","Stay positive.","Hard work pays.","Dream big.","Never give up."
];
function generateQuote(){
  let q = quotes[Math.floor(Math.random()*quotes.length)];
  document.getElementById('quoteOutput').innerText=q;
}
