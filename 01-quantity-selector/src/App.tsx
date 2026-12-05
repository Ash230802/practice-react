import './App.css'
import Header from './components/header'
import logo from './assets/logo.jpg'
import OrderList from './components/orderList'
import { useState } from 'react'
import type { OrderProps } from './components/order'
import orderData from './assets/order.json'


function App() {
  const [products, setProducts] = useState<OrderProps[]>(orderData);
  
  function handleIncrement(id:number) {
    setProducts((previousProducts) => previousProducts.map((item) => item.id === id ? {...item, quantity: item.quantity + 1} : item))
  }

  function handleDecrement(id:number) {
    setProducts((previousProducts) => 
      previousProducts.map((item) => 
        item.id === id 
          ? item.quantity > 0 
            ? {...item, quantity: item.quantity - 1} 
            : item 
          : item
      ))
  }

  // reduce() method is used to calculate the total price of all products in the cart. It takes a callback function that is executed for each item in the products array, and an initial value of 0 for the total price. The callback function takes two arguments: total (the accumulated value) and item (the current item being processed). For each item, it adds the product of the item's price and quantity to the total, and returns the updated total. The final result is stored in the totalPrice variable.
  const totalPrice = products.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <>
      <Header img={{src: logo, alt: "Coffee Logo" }}>
        <h1>Welcome to Coffe Shop</h1>
      </Header>
      <OrderList onDecrement={handleDecrement} onIncrement={handleIncrement} products={products} />
      <p>Total Price: RM {totalPrice}</p>
    </>

  )
}

export default App
