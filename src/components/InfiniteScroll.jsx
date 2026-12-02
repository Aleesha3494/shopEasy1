import { useState, useRef } from "react";

function InfiniteScroll() {
    const allProducts = Array.from(
        { length: 20 },
        (_, index) => `Product ${index + 1}`
    );

    const [products, setProducts] = useState(allProducts.slice(0, 5));
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    // reference to the bottom element
    const loaderRef = useRef(null);

    // load next 5 products
    function loadMoreProducts() {
        if (loading || !hasMore) return;

        setLoading(true);

        setTimeout(() => {
            setProducts((previousProducts) => {
                const newProducts = allProducts.slice(
                    previousProducts.length,
                    previousProducts.length + 5
                );

                if (previousProducts.length + newProducts.length >= allProducts.length) {
                    setHasMore(false);
                }

                return [...previousProducts, ...newProducts];
            });

            setLoading(false);
        }, 1000);
    }
    useEffect(()=>{
        const observer = new IntersectionObserver()
    })
}

export default InfiniteScroll;