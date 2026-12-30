export class Section {
    items;
    renderer;
    selector;
    constructor({ data, renderer }, selector) {
        this.items = data;
        this.renderer = renderer;
        this.selector = selector;
    }
    renderItems() {
        this.items.forEach((item) => {
            this.renderer(item);
        });
    }
    addItem(element) {
        const container = document.querySelector(this.selector);
        container.prepend(element);
    }
}
