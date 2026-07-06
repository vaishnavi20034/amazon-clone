import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "20px",
        borderRadius: "10px",
        width: "220px",
        textAlign: "center",
        background: "#fff",
        boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        width="180"
        height="180"
      />

      <h3>{product.title}</h3>

      <p>₹ {product.price}</p>

      <p>⭐ {product.rating}</p>

      <button
        onClick={() => addToCart(product)}
        style={{
          backgroundColor: "#FFD814",
          border: "none",
          padding: "10px",
          width: "100%",
          cursor: "pointer",
          borderRadius: "5px",
          marginBottom: "10px",
        }}
      >
        Add to Cart
      </button>

      <Link to={`/product/${product.id}`}>
        <button
          style={{
            backgroundColor: "#232F3E",
            color: "white",
            border: "none",
            padding: "10px",
            width: "100%",
            cursor: "pointer",
            borderRadius: "5px",
          }}
        >
          View Details
        </button>
      </Link>
    </div>
  );
}

export default ProductCard;