export type OrderProps = {
    img: {
        src: string,
        alt: string
    },
    id: number,
    title: string,
    price: number,
    description: string,
    onIncrement?: (id:number) => void,
    onDecrement?: (id:number) => void,
    quantity: number
}

// export type OrderProps = PropsWithChildren<{
//     img : {
//         src: string,
//         alt: string
//     },
//     id: number,
//     title: string,
//     price: number,
//     description: string
// }>

export default function Order({id, img, quantity, title, price, description, onDecrement, onIncrement}: OrderProps) {
    return (
        <div className="order">
            <img src={img.src} alt={img.alt} />
            <h3>{title}</h3>
            <p>{description}</p>
            <p>RM {price.toFixed(2)}</p>
            <button onClick={() => onDecrement(id)}>-</button>
            {quantity}
            <button onClick={() => onIncrement(id)}>+</button>
        </div>
    )
}