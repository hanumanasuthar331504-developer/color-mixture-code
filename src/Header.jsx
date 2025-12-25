import { NavLink } from "react-router";
import AddToCart from "./AddToCart";

const Header = () => {
    return (
        <header className="header">
            <div className="logo">MyShop</div>

            <nav className="nav">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/cart">Shop</NavLink>
                <NavLink to="/">Contact</NavLink>
            </nav>
            <AddToCart/>
        </header>
        
    )
}
export default Header;