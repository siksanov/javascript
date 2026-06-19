function getDayName() {
    const days = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];

    return days[this.getDay()];
}

function getTag(content, className){
    return `<${this} class="${className}">${content}` +
            `</${this}>`;
}

const getTag1 = (content, className) => {
    return `<${this} class="${className}">${content}` +
            `</${this}>`;
}

const props = { tagName: 'div'};

function __getTag(className, content){
    return `<${this.tagName} class="${className}">${content}` +
            `</${this.tagName}>`;
}