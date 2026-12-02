
function ProductCard(product){
    return (
        <>
        <article className="product-card">
            <div className="product-image">
                <img src=""alt={product.name}/>

            </div>
            <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-description">
                    {product.discription}</p>
                    <p className="product-category">{product.category}</p>
                    <div className="rating">{product.rating}</div>
            </div>
            <div class name="product-bottom">
                <button className="add-cart">Add to Cart</button>
            </div>
        </article>
        
        </>
    )
}
export default ProductCard;