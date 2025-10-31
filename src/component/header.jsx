import { Link } from "react-router-dom";

export default function Header(){
    return(
        <>
            <header class="navbar">
                <div class="logo">
                <Link style={{textDecoration: 'none', color: 'black'}} to={"/"}>FPT Aptech</Link>
                </div>
                <nav class="nav-links">
                <a href="#">About Us</a>
                <a href="#">Products</a>
                <a href="#">Booking</a>
                <a href="#">Locations</a>
                </nav>
                <div class="nav-buttons">
                <button class="signin">Sign In</button>
                <button class="signup">Sign Up</button>
                </div>
            </header>
        </>
    )
}