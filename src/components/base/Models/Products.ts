import type { IProduct } from "../../types/index";

export class Products {
  private items: IProduct[] = [];
  private selectedItem: IProduct | undefined = undefined;

  constructor() {}

  //   Получаем список всех товаров
  getAllItems(): IProduct[] {
    return this.items;
  }

  //   Сохраняем массив всех товаров
  setAllItems(items: IProduct[]): void {
    const selectedId = this.selectedItem?.id;
    this.items = items;
    this.selectedItem = selectedId ? this.getItemById(selectedId) : undefined;
  }

  //   Получаем выбранную карточку товара
  getSelectedItem(): IProduct | undefined {
    return this.selectedItem;
  }

  //   Находим продукт по его индентификатору
  getItemById(id: string): IProduct | undefined {
    return this.items.find((product) => product.id === id);
  }

  //   Сохраняем выбранную карточку товара
  setSelectedItem(item: IProduct | undefined): void {
    this.selectedItem = item;
  }
}
