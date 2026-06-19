const labelRecursion = document.createElement('label');
const inputText = document.createElement('input');

inputText.setAttribute('id', 'recursion');
inputText.style.minHeight = '10px';
inputText.style.display = 'block';
labelRecursion.setAttribute('for', 'recursion');
labelRecursion.style.display = 'block';
labelRecursion.textContent = 'Факториал:';

document.body.append(labelRecursion, inputText);

const factorial = (val) => {
    if (val == 1)
        return 1;
    else
        return val * factorial(val - 1); 
}

inputText.addEventListener('input', () => {
    let targetElement = document.getElementById('resultFact');
    if (!targetElement) {
        targetElement = document.createElement('div');
        targetElement.setAttribute('id', 'resultFact');
        document.body.append(targetElement);
    }
    targetElement.textContent = factorial(inputText.value);
});