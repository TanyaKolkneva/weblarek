import { IProductsResponse, IProducts } from "../types";

export class Products {
  private items: IProducts[] = [];
  private total: number = 0;
  private selectedItem: IProducts | null = null;

  constructor() {}

  getAllItems(): IProducts[] {
    return this.items;
  }

  setAllItems(response: IProductsResponse): void {
    const selectedId = this.selectedItem?.id;
    this.items = response.items;
    this.total = response.total;
    this.selectedItem = selectedId
      ? (this.getItemById(selectedId) ?? null)
      : null;
  }

  setItems(items: IProducts[]): void {
    this.setAllItems({ total: items.length, items });
  }

  getTotal(): number {
    return this.total;
  }

  getSelectedItem(): IProducts | null {
    return this.selectedItem;
  }

  getItemById(id: string): IProducts | null {
    return this.items.find((product) => product.id === id) ?? null;
  }

  setSelectedItem(item: IProducts | null): void {
    this.selectedItem = item;
  }
}
