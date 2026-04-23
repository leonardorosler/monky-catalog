import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import type { Product } from "../types";

function Home(){
    const [ products, setProducts] = useState<Product[]>([])

    useEffect(() => {
        async function loadProducts() {
            try {
                const data = await getProducts()
                setProducts(data)
            } catch (error) {
                console.error(error)
            }
        }

        loadProducts()
    },[])

    return (
        <div>
            <h1>Produtos</h1>

            {products.map(product => (
                <div key={product.id}>
                    <h2>{product.title}</h2>
                    <p>R$ {product.price}</p>
                </div>
            ))}
        </div>
    )
}

export default Home