export type RendererFunction<T> = (item: T) => void;

export class Section<T> {
  private items: T[];
  private renderer: RendererFunction<T>;
  private selector: string;

  constructor(
    {data, renderer}: {data: T[]; renderer: RendererFunction<T>}, selector: string
  ) {
    this.items = data;
    this.renderer = renderer;
    this.selector = selector;
  }

  renderItems(): void {
    // Almacena un método público que renderiza todos los elementos en la página. La función renderer() renderizará cada elemento.
    this.items.forEach((item) => {
      this.renderer(item);
    });
  }

  addItem(element: HTMLElement): void {
    // Almacena un método público llamado addItem() que toma un elemento del DOM (HTMLElement) y lo agrega al contenedor.
    const container = document.querySelector(this.selector) as HTMLElement;
    container.prepend(element);
  }
}