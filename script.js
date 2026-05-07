const displayExpr = document.getElementById('display-expr');
const displayResult = document.getElementById('display-result');

let currentNumber = '0'; //главный экран, то что вводит пользователь. И хранит второе число
let firstNumber = null; //хранит 1 число полученное от пользователя, после нажатия на оператор
let operator = null;
let shouldReset = false;

function updateDisplay(){ // функция обновления чисел на главном дисплее
    displayResult.textContent = currentNumber;
}
updateDisplay();

const buttons = document.querySelectorAll('.grid button');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent.trim();
        // Цифры
        if (value >= '0' && value <= '9') {
            if (currentNumber === '0' || shouldReset === true) {
                currentNumber = value;
                shouldReset = false;
            } else {
                currentNumber += value;
            }
            updateDisplay();
        }
        // Запятая или точка
        else if (value === ',' || value === '.') {
            if (!currentNumber.includes('.')) {
                currentNumber += '.';
                updateDisplay();
            }
        }
        // Операторы
        else if (['+', '−', '×', '÷'].includes(value)) {
            firstNumber = currentNumber;
            operator = value;
            currentNumber = '0';
            updateDisplay();
        }
        else if (value === 'AC') {
            currentNumber ='0';
            firstNumber = null;
            operator = null;
            updateDisplay();
        }
        else if(button.id === 'btn__+/'){
            if(currentNumber !== '0'){
                if(currentNumber.startsWith('-')){
                    currentNumber = currentNumber.substring(1);
                } else{
                    currentNumber = '-' + currentNumber;
                }
                updateDisplay();
            }
        }

        // Равно
        else if (value === '=') {
            if (firstNumber !== null && operator !== null) {
                let result;
                const num1 = parseFloat(firstNumber);
                const num2 = parseFloat(currentNumber);

                if (operator === '+') result = num1 + num2;
                else if (operator === '−') result = num1 - num2;
                else if (operator === '×') result = num1 * num2;
                else if (operator === '÷') {
                    if(num2 === 0){
                        displayResult.textContent = 'На ноль делить нельзя';
                        setTimeout(() =>{
                            currentNumber = '0';
                            firstNumber = null;
                            operator = null;
                            updateDisplay();
                        }, 1500);
                        return;
                    }
                    result = num1 / num2;
                }
                currentNumber = result.toString();
                updateDisplay();
                shouldReset = true;
                firstNumber = null;
                operator = null;
            }
        }
    });
});







