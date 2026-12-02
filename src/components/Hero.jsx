import './Hero.css';
function Hero(){
    let name = "shopEasy";
    return(
        <>
        <section class="hero">
            <div class="hero-content">
                <h1>Welcome to Shop Easy</h1>
                <p>Your one-stop shop for all your needs!</p>
                <a href="#products" class="shop-btn">Shop Now</a>
            </div>
        </section>
        </>
    )
}
export default Hero;