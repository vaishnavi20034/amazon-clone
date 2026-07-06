import "./../styles/Header.css";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Header({ search, setSearch }) {
  const { cart } = useContext(CartContext);

  return (
    <header className="header">
      <h2>Amazon Clone</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Link to="/cart" className="cart-link">
        🛒 Cart ({cart.length})
      </Link>
    </header>
  );
}

export default Header;