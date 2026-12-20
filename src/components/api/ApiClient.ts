import { IApi, IOrder, IOrderResult, IProductsResponse } from "../../types";

export class ApiClient {
  private api: IApi;

  constructor(api: IApi) {
    this.api = api;
  }

  async getProducts(): Promise<IProductsResponse> {
    const response = await this.api.get<IProductsResponse>("/product/");
    return response;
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
