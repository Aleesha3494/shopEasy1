import './Categories.css'
function Categories(){
    let name = "shopEasy";
    return(
        <>
        <section id="categories" class="categories-section">
            <h2>Shop by the category</h2>
            <div class="Categories">
                <div class="Category">
                    💻<h3>Electronics</h3>
                </div>
                <div class="Category">
                    👔<h3>Clothing</h3>
                </div>
                <div class="Category">
                    🕶️<h3>Acessories</h3>
                </div>
                <div class="Category">
                    👟<h3>Footwear</h3>
                </div>
            </div>
        </section>
        </>
    )
}
export default Categories;