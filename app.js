/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/
let currentInput = '0'; 
let operator = null;
let firstNumber = null; 
let waitingForSecondNumber = false;
/*------------------------ Cached Element References ------------------------*/

const displayElement = document.querySelector('.display')
const numberButtonsElement = document.querySelectorAll('.button.number')
const operatorButtonsElement = document.querySelectorAll('.button.operator');
const equalButtonElement = document.querySelector('.button.equals'); 
displayElement.textContent = currentInput;
/*----------------------------- Event Listeners -----------------------------*/

for(const button of numberButtonsElement){
    button.addEventListener('click',inputNumber)
}

for(const button of operatorButtonsElement){
    button.addEventListener('click',addOperator)
}

equalButtonElement.addEventListener('click',handleEquals);

/*-------------------------------- Functions --------------------------------*/


function inputNumber(event){
    const clickedNumber = event.target.textContent;

    if(currentInput === '0'){
        currentInput = clickedNumber;
    }
    else if(waitingForSecondNumber === false){
        currentInput += clickedNumber;
    }
    else if(waitingForSecondNumber === true){
        currentInput = clickedNumber;
        waitingForSecondNumber = false;
    }
    displayElement.textContent = currentInput;
}
function addOperator(event){
    const nextOperator = event.target.textContent;

    if(nextOperator === 'C'){
     
     currentInput = '0'; 
     operator = null;
     firstNumber = null; 
     waitingForSecondNumber = false;

        displayElement.textContent = currentInput;
    return;

    }

    const inputValue = Number(currentInput);

    if(firstNumber === null){
        firstNumber = inputValue;
    }

    operator = nextOperator;
    waitingForSecondNumber = true;

    
}
function calculateMath(num1, num2, operator){
    if(operator === '+'){
        return num1 + num2;
    }
    else if(operator === '-'){
        return num1 - num2;
    }
    else if(operator === '*'){
        return num1 * num2;
    }
    else if(operator === '/'){
        return num1 / num2;
    }

    return num2;
    
        
}

function handleEquals(event){
    if(operator === null){
        return;
    }
    const secondNum = Number(currentInput);
    const result = calculateMath(firstNumber, secondNum, operator);

    currentInput = String(result);
    displayElement.textContent = currentInput;

    firstNumber = result;
    operator = null;
    waitingForSecondNumber = false;

}





