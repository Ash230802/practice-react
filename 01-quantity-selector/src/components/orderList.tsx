import Order from "./order"
//import orderData from "../assets/order.json"
import { type OrderProps } from "./order";


type OrderListProps = {
    products: OrderProps[];
    onIncrement: (id:number) => void;
    onDecrement: (id:number) => void;
}
export default function OrderList({products, onIncrement, onDecrement}: OrderListProps) {
    return (
        <ul>
            {products.map((item) => (
                <li key={item.id}>
                    <Order 
                        id={item.id}
                        title={item.title} 
                        img={item.img} 
                        price={item.price} 
                        description={item.description} 
                        onDecrement={onDecrement} 
                        onIncrement={onIncrement}
                        quantity={item.quantity}
                    />
                </li>
            ))}
        </ul>
    )

}