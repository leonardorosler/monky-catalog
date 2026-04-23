import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import type { Product } from "../types";
import ProductCard from "../components/ProductCard";

function Home() {
    const [products, setProducts] = useState<Product[]>([])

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
    }, [])

    return (
        <div>
            <h1>Produtos</h1>
            <div>
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    )
}

export default Home