import { IBuyer, TBuyerErrors, TPayment } from "../../types/index";

export class Buyer {
  private payment: TPayment = "";
  private address: string = "";
  private email: string = "";
  private phone: string = "";

  constructor() {}

  // Получить данные покупателя
  getBuyerData(): IBuyer {
    return {
      payment: this.payment,
      address: this.address,
      email: this.email,
      phone: this.phone,
    };
  }

  // Проверить данные покупателя
  checkBuyerData(): TBuyerErrors {
    const errors: TBuyerErrors = {};

    if (this.payment.trim().length == null) {
      errors.payment = "Не выбран тип оплаты";
    }

    if (this.address.trim().length == null) {
      errors.address = "Не указан адрес";
    }

    if (this.email.trim().length == null) {
      errors.email = "Не указана электронная почта";
    }

    if (this.phone.trim().length == null) {
      errors.phone = "Не указан номер телефона";
    }

    return errors;
  }

  // Сохранить данные покупателя
  setBuyerData(data: Partial<IBuyer>): void {
    if (data.payment !== undefined) {
      this.payment = data.payment;
    }

    if (data.address !== undefined) {
      this.address = data.address;
    }

    if (data.email !== undefined) {
      this.email = data.email;
    }

    if (data.phone !== undefined) {
      this.phone = data.phone;
    }
  }

  // Очистить сохраненные данные покупателя
  clearBuyerData(): void {
    this.payment = "";
    this.address = "";
    this.email = "";
    this.phone = "";
  }
}
