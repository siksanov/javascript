let spoilerState = false;

const onHeaderClick = (event) => {
    const styleContent = event.target.parentElement.querySelector('div').style;
    spoilerState = !spoilerState;

    if (spoilerState) {
        styleContent.maxHeight = '0px';
        event.target.textContent = event.target.textContent.replaceAll('[+] ', '[-] ');
    }
    else {
        styleContent.maxHeight = '500';
        event.target.textContent = event.target.textContent.replaceAll('[-] ', '[+] ');
    }
}

const spoiler = document.createElement('div');
spoiler.id = 'spoiler';
const header = document.createElement('h6');
header.textContent = '[+] Объявление функции:';
const content = document.createElement('div');
content.style.overflow = 'hidden';
content.style.maxHeight = '500px';
content.style.transition = 'max-height 1s'
content.append(Object.assign(document.createElement('p'), { innerHTML: 'Объявление функции записывается в формате:' }));
content.append(Object.assign(document.createElement('p'), { innerHTML: 'function &lt;имя функции&gt;([&lt;имена параметров, принимаемых функцией, &rAarr;' }));
content.append(Object.assign(document.createElement('p'), { innerHTML: 'через запятую&gt;]) {' }));
content.append(Object.assign(document.createElement('p'), { innerHTML: '    &lt;тело функции&gt;' }));
content.append(Object.assign(document.createElement('p'), { innerHTML: '}' }));
content.append(Object.assign(document.createElement('p'), {
    innerHTML: 'Имя функции должно включать только буквы, цифры, символы доллара (<code>$</code>), \
                    подчёркивания (<code>_</code>), не должно начинаться с цифры, равно как и совпадать \
                    с каким-либо из ключевых слов языка (см. <em>разд. 3.2</em>). Можно сказать, что имя \
                    функции подчиняется тем же правилам, что и имя переменной (см. <em>разд. 3.10.1</em>).'}));
content.append(Object.assign(document.createElement('p'), {
    innerHTML: 'Имя функции должно быть уникальным в пределах области видимости функций \
                    (о ней — чуть позже).'}));
content.append(Object.assign(document.createElement('p'), { innerHTML: 'Имена функций чувствительны к регистру символов (как и имена переменных).' }));


document.body.append(spoiler);
spoiler.append(header);
spoiler.append(content);

header.addEventListener('click', onHeaderClick);
