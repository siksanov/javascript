function createSpoiler(header, content, state = false, decoration) {
    let stateSpoiler = false;

    if (typeof header === 'string') {
        const value = header;
        header = document.getElementById(header) ?? document.createElement('h6');
        header.innerHTML = value;
    }
    if (typeof content === 'string') {
        const value = content;
        content = document.getElementById(content) ?? document.createElement('div');
        content.innerHTML = value;
    }


    if (decoration)
        header.classList.add(decoration);
    header.innerHTML = '[+] ' + header?.textContent;
    content.style.overflow = 'hidden';
    content.style.whiteSpace = 'pre-wrap';
    content.style.maxHeight = '0px';
    content.style.wordBreak = 'break-word';

    if (state) {
        onSpoiler();
    }


    function onSpoiler() {
        stateSpoiler = !stateSpoiler;

        if (stateSpoiler) {
            content.style.maxHeight = 'none';
            header.textContent = header.textContent.replace('[+] ', '[-] ');
        } else {
            content.style.maxHeight = '0px';
            header.textContent = header.textContent.replace('[-] ', '[+] ');
        }
    }


    header.addEventListener('click', onSpoiler);
    document.body.append(header, content);
}


const createSpoilers = (...elements) => {
    elements.forEach(el => {
        console.log(el);
        createSpoiler(...el);
    })
}