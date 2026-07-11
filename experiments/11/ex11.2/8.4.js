class Spoiler {
    #element
    #state = false
    #decoration = ''


    onOpen = () => {
        if (this.state)
            this.element.classList.add('opened');
        else
            this.element.classList.remove('opened');

        this.state = !this.state;
    }
    
    constructor(element, state, decoration) {
        this.element = element;
        this.state = state;
        this.decoration = decoration;

        const header = this.element.querySelector('h6');
        this.element.classList.add('spoiler');

        if (decoration)
            this.element.classList.add(decoration);

        this.onOpen();
        header.addEventListener('click', this.onOpen);
    }
    
}