let spoilerState = false;

function onHeaderClick() {
    spoilerState = !spoilerState;
    const styleDiv = this.parentElement.querySelector('div').style;
    const openStr = '[+] ', closeStr = '[-] ';

    if (spoilerState) {
        styleDiv.maxHeight = '0px';
        this.textContent = this.textContent.replaceAll(openStr, closeStr);
    } else {
        styleDiv.maxHeight = '500px';
        this.textContent = this.textContent.replaceAll(closeStr, openStr);
    }
        
}