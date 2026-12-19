import "./scss/styles.scss";

import { Products } from "./components/base/Models/Products";
import { Cart } from "./components/base/Models/Cart";
import { API_URL } from "./utils/constants";
import { ApiClient } from "./components/base/ApiClient";
import { Api } from "./components/base/Api";
import { apiProducts } from "./utils/data";
import { Buyer } from "./components/base/Models/Buyer";
import { IBuyer } from "./types";

const productsModel = new Products();
const cartModel = new Cart();
const buyerModel = new Buyer();

productsModel.setAllItems(apiProducts.items);
console.log("Массив товаров из локальных данных:", productsModel.getAllItems());

const pricedItem = productsModel
  .getAllItems()
  .find((item) => item.price !== null);

if (pricedItem) {
  const selectedItem = productsModel.getItemById(pricedItem.id);

  if (selectedItem) {
    productsModel.setSelectedItem(selectedItem);
    console.log("Выбранный товар:", productsModel.getSelectedItem());

    cartModel.addItem(selectedItem);
    console.log(
      "Наличие товара в корзине:",
      cartModel.getAvailabilityItem(selectedItem.id),
    );
    console.log("Количество товаров в корзине:", cartModel.countItems());
    console.log("Список товаров в корзине:", cartModel.getCartItems());
    console.log("Сумма товаров в корзине:", cartModel.getTotalCost());

    cartModel.deleteItem(selectedItem);
    console.log(
      "Наличие товара, после удаления из корзины:",
      cartModel.getAvailabilityItem(selectedItem.id),
    );
    console.log(
      "Корзина после удаления из нее товара:",
      cartModel.getCartItems(),
    );
  }
} else {
  console.log("В ApiProducts.items нет товаров с ценой для проверки корзины");
}

const api = new Api(API_URL);
const apiClient = new ApiClient(api);

try {
  const serverItems = await apiClient.getProducts();
  productsModel.setAllItems(serverItems);
  console.log(
    "Массив товаров в каталоге после ответа сервера:",
    productsModel.getAllItems(),
  );
} catch (error) {
  console.error("Ошибка при получении товаров с сервера:", error);
}

const fullBuyer: IBuyer = {
  payment: "cash",
  email: "username@example.com",
  phone: "+70123456789",
  address: "Российская 40",
};

buyerModel.setBuyerData(fullBuyer);
console.log(
  "Данные сохранены и проверены. Вы указали:",
  buyerModel.getBuyerData(),
);
console.log("Ошибки при заполненных данных:", buyerModel.checkBuyerData());

buyerModel.clearBuyerData();
console.log("Данные после очистки:", buyerModel.getBuyerData());
console.log("Ошибки после очистки", buyerModel.checkBuyerData());
