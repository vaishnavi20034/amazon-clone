import { useParams } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "40px",
        padding: "40px",
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        width="350"
      />

      <div>
        <h1>{product.title}</h1>

        <h2>₹ {product.price}</h2>

        <h3>⭐ {product.rating}</h3>

        <p>{product.description}</p>

        <button
          onClick={() => addToCart(product)}
          style={{
            padding: "12px 25px",
            background: "#FFD814",
            border: "none",
            cursor: "pointer",
            borderRadius: "6px",
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;