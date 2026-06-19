const labelHeader = document.createElement('label');
const labelContent = document.createElement('label');
const inputHeader = document.createElement('input');
const inputContent = document.createElement('textArea');
const btnCreateSpoiler = document.createElement('button');


labelHeader.htmlFor = inputHeader.id ='headerSpoiler';
labelHeader.textContent = 'Заголовок спойлера';
labelHeader.style.display = inputHeader.style.display = 'block';
labelContent.htmlFor = inputContent.id = 'labelContent';
labelContent.textContent = 'Содержимое спойлера';
labelContent.style.display = inputContent.style.display = 'block';
btnCreateSpoiler.textContent = 'Создать спойлер';


document.title = 'Создание спойлера';
document.body.append(labelHeader, inputHeader, labelContent, inputContent, btnCreateSpoiler);


function onCreateSpoiler(title, text) {
    const spoiler = document.createElement('div');
    const header = document.createElement('h6');
    const content = document.createElement('div');
    let spoilerState = false;

    header.innerHTML = '[+] ' + title;
    content.innerHTML = text;
    content.style.overflow = 'hidden';
    content.style.maxHeight = 0;
    content.style.whiteSpace = 'pre-wrap';
    content.style.wordBreak = 'break-word';

    spoiler.classList.add('spoiler');
    spoiler.append(header, content);


    function onSpoiler() {
        spoilerState = !spoilerState;

        if (spoilerState) {
            content.style.maxHeight = 'none';
            header.textContent = header.textContent.replace('[+] ', '[-] ');
        } else {
            content.style.maxHeight = '0px';
            header.textContent = header.textContent.replace('[-] ', '[+] ');
        }
    }

    header.addEventListener('click', onSpoiler);
    document.body.append(spoiler);
}


btnCreateSpoiler.addEventListener('click', () => onCreateSpoiler(inputHeader.value, inputContent.value));