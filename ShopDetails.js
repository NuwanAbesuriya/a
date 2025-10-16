import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function ShopDetails() {
  const { shopId } = useParams();
  const [shop, setShop] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchShopAndItems() {
      try {
        const shopRes = await axios.get(`http://localhost:8086/api/v1/shop/${shopId}`);
        setShop(shopRes.data.data || shopRes.data);
        const itemsRes = await axios.get(`http://localhost:8086/api/v1/item/shop/${shopId}`);
        setItems(itemsRes.data.data || []);
      } catch (err) {
        setShop(null);
        setItems([]);
      }
      setLoading(false);
    }
    fetchShopAndItems();
  }, [shopId]);

  if (loading) return <div>Loading shop details...</div>;
  if (!shop) return <div>Shop not found.</div>;

  return (
    <div style={{ minHeight: "100vh", background: "#f7f9fa", padding: "32px 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ fontWeight: "bold", marginBottom: "18px", color: "#e41717" }}>
          {shop.shopName || shop.shopname}
        </h2>
        <div style={{ marginBottom: "12px", color: "#555" }}>
          <b>City:</b> {shop.city}
        </div>
        <div style={{ marginBottom: "12px", color: "#555" }}>
          <b>Address:</b> {shop.address}
        </div>
        <div style={{ marginBottom: "12px", color: "#555" }}>
          <b>Contact:</b> {shop.contactNo}
        </div>
        <h3 style={{ margin: "32px 0 18px 0" }}>Shop Items</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
          {items.length === 0 ? (
            <div>No items found for this shop.</div>
          ) : (
            items.map(item => (
              <div key={item.itemId} style={{
                background: "#fff",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                padding: "18px",
                width: "220px",
                textAlign: "center"
              }}>
                <img
                  src={item.imageUrl || "https://mdbootstrap.com/img/Photos/Others/placeholder.jpg"}
                  alt={item.itemName}
                  style={{ width: "96px", height: "96px", objectFit: "cover", borderRadius: "8px", marginBottom: "12px" }}
                />
                <div style={{ fontWeight: "bold", marginBottom: "8px" }}>{item.itemName}</div>
                <div style={{ color: "#555", marginBottom: "8px" }}>{item.itemBrand}</div>
                <div style={{ color: "#e41717", fontWeight: "bold" }}>Rs. {item.sellingPrice}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default ShopDetails;