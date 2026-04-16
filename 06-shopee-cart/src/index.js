import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");

//criando dois itens
const item1 = await createItem("iphone 17 pro max", 11000, 1);
const item2 = await createItem("blusa da nike", 600, 1);
const item3 = await createItem("atlanta tn", 1000, 1);
const item4 = await createItem("monitor gamer", 600, 1);
const item5 = await createItem("fone de ouvido", 30.99, 1);


// adicionei dois itens ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);
await cartService.addItem(myCart, item3);
await cartService.addItem(myCart, item4);
await cartService.addItem(myCart, item5);

await cartService.deleteItem(myCart,item1)
await cartService.deleteItem(myCart,item1)
await cartService.deleteItem(myCart,item2)
await cartService.deleteItem(myCart,item2)
await cartService.deleteItem(myCart,item3)
await cartService.deleteItem(myCart,item3)







await cartService.displaycart(myCart);
// deletei dois itens do carrinho
// await cartService.deleteItem(myCart, item2.name);
// await cartService.deleteItem(myCart, item1.name);
await cartService.calculateTotal(myCart);
