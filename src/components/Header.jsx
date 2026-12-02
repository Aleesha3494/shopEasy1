import './Header.css';
function Header(){
    let name = "shopEasy";
    return(
        <>
        <header class="header">
        <div class="logo">
            🛒 Shop Easy
        </div>
        <nav class="navbar">
            <a href="#">Home</a>
            <a href="#">Products</a>
            <a href="#">Categories</a>
            <a href="#">Contact</a>
            <a href="#" class="cart">🛒Cart</a>
        </nav>
    </header>
        </>
    )
}
export default Header;