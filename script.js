let currentInput ="0";
let tokens = [];
let expression = "0";
let waitingForSecondNumber = false;
let calculated = false;
    
const operators = ["*" , "-" ,"/","+","%"];
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");


buttons.forEach(function(button){
    button.addEventListener("click",function(){
       
        const value= button.textContent;

        if ("0123456789.".includes(value)){

            appendNumber(value);

        }else if ("+-/%*".includes(value)){
            chooseOperator(value);
            
        }else if (value === "="){

            calculate();
            
        }else if (value === "C"){

            clearCalculator();
            
        }else if (value === "⌫"){
            
            deleteLastCharacter();

        }
    });
});

function appendNumber(value){
if (value ==="."){
    if (currentInput.includes(".")){
        return;
    }else{
        if (waitingForSecondNumber){

            currentInput = "0"+value;
            expression += "0"+value;

        }else{
            if (currentInput === "0") {        
                currentInput += value;
                expression += value;}
            else{
            currentInput += value;
            expression += value;}
        }
        waitingForSecondNumber = false;
        }
    }
else{
    if (calculated){
        currentInput = value;
        expression = value;
        tokens = [];
        calculated = false;
    }else{ 
        if (waitingForSecondNumber){
            currentInput = value;
            expression += value;
            waitingForSecondNumber = false;
        }else{
            if (currentInput === "0"){   
                currentInput = value;
                expression = value;}
            else{
                currentInput += value;
                expression += value;}
        }
    }
}
updateDisplay();
}

function chooseOperator(value){ 
    let n= expression.length - 1;
    
    if (operators.includes(expression[n]) ){
        expression = expression.slice(0,-1);
        tokens.splice(tokens.length-1,1,value);
    } else{
        if (tokens.length === 0) {
            tokens.push(Number(currentInput));
        }
        tokens.push(value);
    }
    expression += value;
    waitingForSecondNumber = true ;
    calculated = false;
    updateDisplay();
}

function clearCalculator(){
    currentInput ="0";
    expression = "0";
    waitingForSecondNumber = false;
    calculated = false;
    tokens = [];
    updateDisplay();
}

function deleteLastCharacter(){
    let n= expression.length;
    if (n === 1){
        clearCalculator();
        return;

    }else {
        if (isNaN(expression[n-1])){
            expression = expression.slice(0,-1);
            tokens.pop();
            tokens.pop();
            let current="";
            for (let i = n-2; i>=0; i--){
                if ("+-*/%".includes(expression[i])){
                    break;
                }
                current = expression[i] + current;
            }
            currentInput = current;
            waitingForSecondNumber = false;
            
        }else{
            expression = expression.slice(0,-1);
            currentInput = currentInput.slice(0,-1);
            tokens = [];

            let number = "";

            for (let i = 0; i < expression.length; i++) {

                if (operators.includes(expression[i])) {

                    if (number !== "") {
                        tokens.push(Number(number));
                        number = "";
                    }

                    tokens.push(expression[i]);

                } else {

                    number += expression[i];

                }
            }
            if (number !== "") {
                tokens.push(Number(number));    
            }
            if (operators.includes(tokens[tokens.length - 1])) {
                waitingForSecondNumber = true;
            }else{
                waitingForSecondNumber = false;
            }
        }
        if(currentInput === ""){
            currentInput = "0";
        }
    updateDisplay();
    }
}

function updateDisplay(){

    display.textContent = expression;

}

function calculate(){
    let result;
    if (operators.includes(tokens[tokens.length - 1])) {
            tokens.push(Number(currentInput));
    }else{
        return;
    }

    for(let i=0;i<tokens.length; i++){
        
        if (tokens[i]=== "*"|| tokens[i] === "/"||tokens[i] === "%") {
            let previousOperator = tokens[i - 2];
            switch(tokens[i]){
                case "*":
                    result = tokens[i-1] * tokens[i+1];
                    if (!Number.isInteger(result)) {
                        result = Number(result.toFixed(4));
                    }
                    break;
                case "/":
                    if (tokens[i+1] === 0){
                        display.textContent = "error";
                        return;
                    }

                    result = tokens[i-1] / tokens[i+1];

                    if (!Number.isInteger(result)) {
                        result = Number(result.toFixed(4));
                    }

                    break;
                case "%":
                    if (previousOperator === "+" || previousOperator === "-") {
                        result = (tokens[i - 1] * tokens[i + 1]) / 100;
                    }
                    else if (previousOperator === "*" || previousOperator === "/") {
                        result = tokens[i + 1] / 100;
                    }
                    else {
                        result = tokens[i - 1] / 100;
                    }
                    if (!Number.isInteger(result)) {
                        result = Number(result.toFixed(4));
                    }
                    break;
                default:
                    break;
            }
        tokens.splice(i-1,3,result);
        i--;
    }
}

    for(let i=0;i<tokens.length; i++){
        
        if (tokens[i]=== "+"|| tokens[i] === "-") {
            switch(tokens[i]){
                case "+":
                    result = tokens[i-1] + tokens[i+1];
                    break;
                case "-":
                    result = tokens[i-1] - tokens[i+1];
                    break;
                default:
                    break;
            }
            if (!Number.isInteger(result)) {
                        result = Number(result.toFixed(4));
            }
            tokens.splice(i-1,3,result);
            i--;

        }}
    currentInput = tokens[0].toString();
    expression = currentInput;
    tokens = [];
    waitingForSecondNumber = true;
    calculated = true;
    updateDisplay();
}