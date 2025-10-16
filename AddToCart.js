import React, { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddToCart() {
  const [cart, setCart] = useState([]);
  const [voucher, setVoucher] = useState("");
  const [selected, setSelected] = useState([]);
  const navigate = useNavigate();

  // Get userId from localStorage user object
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user.id || user.userId;

  // Fetch cart from backend
  useEffect(() => {
    async function fetchCart() {
      if (!userId) {
        setCart([]);
        setSelected([]);
        return;
      }
      try {
        const res = await axios.get(`http://localhost:8086/api/cart/${userId}`);
        const items = res.data.items || res.data.data?.items || [];
        // Fetch full item details for each cart item
        const detailedItems = await Promise.all(
          items.map(async cartItem => {
            try {
              const itemRes = await axios.get(`http://localhost:8086/api/v1/item/${cartItem.itemId}`);
              return {
                ...cartItem,
                ...itemRes.data.data // merge item details into cart item
              };
            } catch {
              return cartItem; // fallback if item fetch fails
            }
          })
        );
        setCart(detailedItems);
        setSelected(detailedItems.map(() => true));
      } catch (err) {
        setCart([]);
        setSelected([]);
      }
    }
    fetchCart();
  }, [userId]);

  // Quantity change (update local state only, for backend update you need an API call)
  const handleQty = (idx, delta) => {
    setCart(cart =>
      cart.map((item, i) =>
        i === idx
          ? { ...item, qty: Math.max(1, Number(item.qty || 1) + delta) }
          : item
      )
    );
  };

  // Remove item (call backend if needed)
  const handleRemove = idx => {
    setCart(cart => cart.filter((_, i) => i !== idx));
    setSelected(selected => selected.filter((_, i) => i !== idx));
    // Optionally call backend to remove item from cart
  };

  // Select all
  const handleSelectAll = checked => {
    setSelected(cart.map(() => checked));
  };

  // Select one
  const handleSelect = (idx, checked) => {
    setSelected(selected => selected.map((s, i) => (i === idx ? checked : s)));
  };

  // Calculate subtotal
  const subtotal = cart.reduce((sum, item, idx) => selected[idx] ? (item.price * item.qty) + sum : sum, 0);

  // Proceed to checkout
  const handleCheckout = async () => {
    if (selected.filter(Boolean).length === 0) return;
    try {
      await axios.post(`http://localhost:8086/api/cart/${userId}/checkout`);
      navigate("/billingandaddress");
    } catch (err) {
      alert("Checkout failed!");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      width: "100vw",
      background: "#f7f9fa",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      padding: "40px 0"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "1600px",
        display: "flex",
        gap: "40px",
        justifyContent: "center",
        alignItems: "flex-start"
      }}>
        {/* Left: Cart Items */}
        <div style={{ flex: 2, minWidth: "400px" }}>
          <div style={{
            background: "#fff",
            borderRadius: "16px",
            padding: "32px",
            marginBottom: "32px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)"
          }}>
            {/* Header Row */}
            <div style={{
              display: "flex",
              alignItems: "center",
              borderBottom: "2px solid #e0e0e0",
              paddingBottom: "12px",
              marginBottom: "18px",
              fontWeight: "bold",
              fontSize: "1.05rem",
              color: "#555",
              background: "#f7f7f7"
            }}>
              <div style={{ width: "40px", textAlign: "center" }}>
                <input
                  type="checkbox"
                  checked={selected.every(Boolean)}
                  onChange={e => handleSelectAll(e.target.checked)}
                  style={{ accentColor: "#e41717" }}
                />
              </div>
              <div style={{ width: "80px", textAlign: "center" }}>Image</div>
              <div style={{ flex: 1 }}>Item Name</div>
              <div style={{ width: "120px", textAlign: "center" }}>Quantity</div>
              <div style={{ width: "100px", textAlign: "right" }}>Unit Price</div>
              <div style={{ width: "120px", textAlign: "right" }}>Total Price</div>
              <div style={{ width: "40px", textAlign: "center" }}>Delete</div>
            </div>
            {/* Cart Items */}
            {cart.length === 0 && (
              <div style={{ textAlign: "center", color: "#888", fontSize: "1.2rem", padding: "40px 0" }}>
                Your cart is empty.
              </div>
            )}
            {cart.map((item, idx) => {
              const validQty = Number(item.qty);
              const displayQty = isNaN(validQty) || validQty < 1 ? 1 : validQty;

              const sellingPrice = Number(item.sellingPrice) || 0;
              const discount = Number(item.discount) || 0;
              const hasDiscount = discount > 0;
              const unitPrice = hasDiscount
                ? (sellingPrice * (1 - discount / 100))
                : sellingPrice;

              const totalPrice = unitPrice * displayQty;

              return (
                <div key={item.id || item.itemId} style={{
                  borderBottom: idx === cart.length - 1 ? "none" : "1px solid #eee",
                  padding: "24px 0",
                  display: "flex",
                  alignItems: "center",
                  gap: "0"
                }}>
                  {/* Select checkbox */}
                  <div style={{ width: "40px", textAlign: "center" }}>
                    <input
                      type="checkbox"
                      checked={selected[idx]}
                      onChange={e => handleSelect(idx, e.target.checked)}
                      style={{ accentColor: "#e41717" }}
                    />
                  </div>
                  {/* Item image */}
                  <div style={{ width: "80px", textAlign: "center" }}>
                    <img
                      src={item.imageUrl}
                      alt={item.itemName}
                      style={{
                        width: "64px",
                        height: "64px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        border: "1px solid #e0e0e0"
                      }}
                    />
                  </div>
                  {/* Item name */}
                  <div style={{ flex: 1, fontWeight: "bold", fontSize: "1.1rem" }}>
                    {item.itemName}
                  </div>
                  {/* Quantity controls */}
                  <div style={{ width: "120px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                    <button
                      onClick={() => handleQty(idx, -1)}
                      style={{
                        width: "24px",
                        height: "24px",
                        padding: "0",
                        fontSize: "1.2rem",
                        borderRadius: "4px",
                        border: "1px solid #ccc",
                        background: "#eee",
                        color: "#222",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer"
                      }}
                    >-</button>
                    <span>{displayQty}</span>
                    <button
                      onClick={() => handleQty(idx, 1)}
                      style={{
                        width: "24px",
                        height: "24px",
                        padding: "0",
                        fontSize: "1.2rem",
                        borderRadius: "4px",
                        border: "1px solid #ccc",
                        background: "#eee",
                        color: "#222",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer"
                      }}
                    >+</button>
                  </div>
                  {/* Unit price */}
                  <div style={{ width: "100px", textAlign: "right" }}>
                    <div style={{ fontSize: "1.2rem", color: "#d1006f", fontWeight: "bold" }}>
                      Rs. {unitPrice.toFixed(2)}
                    </div>
                    {hasDiscount && (
                      <>
                        <div style={{ color: "#888", textDecoration: "line-through", fontSize: "0.95rem" }}>
                          Rs. {sellingPrice.toFixed(2)}
                        </div>
                        <div style={{ color: "#28a745", fontWeight: "bold", fontSize: "0.95rem" }}>
                          -{discount}% OFF
                        </div>
                      </>
                    )}
                    {!hasDiscount && (
                      <div style={{ color: "#28a745", fontWeight: "bold", fontSize: "0.95rem" }}>
                        No discounts at that moment
                      </div>
                    )}
                  </div>
                  {/* Total price */}
                  <div style={{ width: "120px", textAlign: "right", fontWeight: "bold" }}>
                    Rs. {totalPrice.toFixed(2)}
                  </div>
                  {/* Delete icon */}
                  <div style={{ width: "40px", textAlign: "center" }}>
                    <FaTrash
                      style={{ color: "#e41717", cursor: "pointer", fontSize: "1.3rem" }}
                      onClick={() => handleRemove(idx)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        {/* Right: Order Summary */}
        <div style={{ flex: 1, minWidth: "340px" }}>
          <div style={{
            background: "#fff",
            borderRadius: "16px",
            padding: "40px 32px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
            minHeight: "420px"
          }}>
            <h4 style={{ marginBottom: "32px", fontWeight: "bold", fontSize: "1.35rem" }}>Order Summary</h4>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "18px", fontSize: "1.1rem" }}>
              <span>Subtotal ({selected.filter(Boolean).length} items)</span>
              <span>Rs. {subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
              <input
                type="text"
                placeholder="Enter Voucher Code"
                value={voucher}
                onChange={e => setVoucher(e.target.value)}
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: "8px",
                  border: "1.5px solid #ccc",
                  fontSize: "1.08rem"
                }}
              />
              <button
                style={{
                  padding: "12px 28px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#1976d2",
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: "1.08rem",
                  cursor: "pointer"
                }}
              >
                APPLY
              </button>
            </div>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "32px",
              fontWeight: "bold",
              color: "#e47a17",
              fontSize: "1.25rem"
            }}>
              <span>Total</span>
              <span>Rs. {subtotal.toFixed(2)}</span>
            </div>
            <button
              style={{
                width: "100%",
                padding: "18px",
                borderRadius: "10px",
                border: "none",
                background: "#ff6f1a",
                color: "#fff",
                fontWeight: "bold",
                fontSize: "1.18rem",
                cursor: selected.filter(Boolean).length === 0 ? "not-allowed" : "pointer",
                opacity: selected.filter(Boolean).length === 0 ? 0.6 : 1,
                transition: "opacity 0.2s"
              }}
              disabled={selected.filter(Boolean).length === 0}
              onClick={handleCheckout}
            >
              PROCEED TO CHECKOUT({selected.filter(Boolean).length})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddToCart;