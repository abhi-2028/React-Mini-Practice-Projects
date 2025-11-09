import "./style/NavBar.css";

export default function NavBar() {
    return (
        <div>
            <nav>
                <div className="logo">
                    <img src="/images/brand_logo.png" alt="logo" />
                </div>
                <ul>
                    <li>Menu</li>
                    <li>Location</li>
                    <li>About</li>
                    <li>Contact</li>
                </ul>

                <button>Login</button>
            </nav>
        </div>
    )
}