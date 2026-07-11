class Spoiler {
	static spoilerClass = 'spoiler'
	static openedClass = 'opened'
	static elementHeader = 'h6'
	#element
	#state = false
	#decoration
	header

	open() {
		this.#state = true;
		this.#element.classList.add(this.constructor.openedClass);
	}

	close() {
		this.#state = false;
		this.#element.classList.remove(this.constructor.openedClass);
	}

	get state() {
		return this.#state;
	}

	set state(state) {
		if (state)
			this.open();
		else
			this.close();
	}

	#onHeaderClick = () => {
		this.state = !this.state;
	}

	constructor(element, state, decoration) {
		this.#element = element;
		element.classList.add(this.constructor.spoilerClass);
		if (state)
			this.open();
		if (decoration)
			element.classList.add(decoration);
		this.header = element.querySelector(this.constructor.elementHeader);
		this.header.addEventListener('click', this.#onHeaderClick);
	}

	static create(...elements) {
		elements.forEach(el => {
			if (Array.isArray(el))
				new this(...el);
			else
				new this(el);
		});
	}
}
