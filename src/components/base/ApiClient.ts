import { IApi, IProduct, IOrder, IOrderResult } from "../../types";

export class ApiClient {
  private api: IApi;

  constructor(api: IApi) {
    this.api = api;
  }

  async getProducts(): Promise<IProduct[]> {
    const response = await this.api.get<{ total: number; items: IProduct[] }>(
      "/product/",
    );
    return response.items;
  }

  async createOrder(orderData: IOrder): Promise<IOrderResult> {
    try {
      const response = await this.api.post<IOrderResult>("/order/", orderData);
      return response;
    } catch (error) {
      console.error("Ошибка при создании заказа:", error);
      throw error;
    }
  }
}
