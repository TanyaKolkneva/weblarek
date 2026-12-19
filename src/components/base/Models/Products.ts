import type { IProduct } from "../../types/index";

export class Products {
  private items: IProduct[] = [];
  private selectedItem: IProduct | undefined = undefined;

  constructor() {}

  getAllItems(): IProduct[] {
    return this.items;
  }

  setAllItems(items: IProduct[]): void {
    const selectedId = this.selectedItem?.id;
    this.items = items;
    this.selectedItem = selectedId ? this.getItemById(selectedId) : undefined;
  }

  getSelectedItem(): IProduct | undefined {
    return this.selectedItem;
  }

  getItemById(id: string): IProduct | undefined {
    return this.items.find((product) => product.id === id);
  }

  setSelectedItem(item: IProduct | undefined): void {
    this.selectedItem = item;
  }
}
