import { IProduct } from "../..types/index";

export class Cart {
  private items: IProduct[] = [];

  constructor() {}

  // Добавили товар в корзину
  addItem(item: IProduct): void {
    if (item.price !== null) {
      this.items.push(item);
    }
  }

  // Удалили товар из корзины
  deleteItem(itemToDelete: IProduct): void {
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
  getCartItems(): IProduct[] {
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
