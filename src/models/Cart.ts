import { IProducts } from "../types";

export class Cart {
  private items: IProducts[] = [];

  constructor() {}

  // Добавили товар в корзину
  addItem(item: IProducts): void {
    if (item.price !== null) {
      this.items.push(item);
    }
  }

  // Удалили товар из корзины
  deleteItem(itemToDelete: IProducts): void {
    this.items = this.items.filter((product) => product.id !== itemToDelete.id);
  }

  // Удалили все товары из корзины
  deleteAllItems(): void {
    this.items = [];
  }

  // Подситываем количество товаров в корзине
  countItems(): number {
    return this.items.length;
  }

  // Показываем список товаров в корзине
  getCartItems(): IProducts[] {
    return this.items;
  }

  // Рассчитываем сумму товаров, которые находятся в корзине
  getTotalCost(): number {
    return this.items.reduce((total, product) => {
      return total + (product.price ?? 0);
    }, 0);
  }

  // Узнаем есть ли в наличии товар
  getAvailabilityItem(id: string): boolean {
    return this.items.some((product) => product.id === id);
  }
}
