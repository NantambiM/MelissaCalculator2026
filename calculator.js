let calculation='';
const display=document.querySelector('#display');
const div=document.querySelector('#click');

display.textContent='0'; 

div.addEventListener('click',(e)=>{
    if (e.target.tagName !== 'BUTTON') return;

    const value=e.target.dataset.value;
    const action=e.target.dataset.action;

    if(value){
        calculation+=value;
        updateDisplay();
}
    
    action==='='&&calculate();
    action==='clear'&&clearCalculation();
});

function calculate() {
    try {
        calculation = String(eval(calculation));
        updateDisplay();
    } catch {
        display.textContent = 'Error';
        calculation = '';
    }
}

function updateDisplay() {
    display.textContent = calculation || '0';
}
function clearCalculation() {
    calculation = '';
    display.textContent = '0';
}
