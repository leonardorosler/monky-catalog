import type { Product } from "../types"

type Props = {
    product: Product
}

function ProductCard ({ product }: Props) {
    return (
        <div>
            <img src={product.image} alt={product.title} width={100}/>
            <h2>{product.title}</h2>
            <p>R$ {product.price}</p>
        </div>
    )
}

export default ProductCard