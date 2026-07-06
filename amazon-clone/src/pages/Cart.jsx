import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Header from "../components/Header";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <Header />

      <div style={{ padding: "20px" }}>
        <h1>Shopping Cart</h1>

        {cart.length === 0 ? (
          <h3>Your cart is empty.</h3>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  border: "1px solid #ccc",
                  padding: "20px",
                  marginBottom: "20px",
                }}
              >
                <img src={item.image} width="120" />

                <h3>{item.title}</h3>

                <p>₹ {item.price}</p>

                <button
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}

            <h2>Total : ₹ {total}</h2>
          </>
        )}
      </div>
    </>
  );
}

export default Cart;