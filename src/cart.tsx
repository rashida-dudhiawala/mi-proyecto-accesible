import * as Ariakit from "@ariakit/react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

// Datos del carrito falso
const FAKE_CART = [
  { id: "1", name: "Duo Sculptural Ring", price: 15.00, size: "M", img: "/images/imagen_1.webp", alt: "Close-up of the wavy texture with a two-tone silver and gold finish." },
  { id: "6", name: "Gold Drop Bracelet", price: 16.99, size: "S", img:"/images/imagen_6.webp", alt: "Gold chain bracelet with small dangling round droplet charms." }
];

export default function CartPage() {
  const navigate = useNavigate();
  const total = FAKE_CART.reduce((acc, item) => acc + item.price, 0).toFixed(2);

  useEffect(() => {
    document.title = "Shopping Cart - Bisu Bisu Jewelry";
  }, []);

  return (
    <div className="container">
      <a href="#main-content" className="skip-link">Jump to main content</a>

      <header className="header">
        <div style={{ flex: 1 }}>
          <Ariakit.Button onClick={() => navigate("/")} className="button-primary">
            ← Continue shopping
          </Ariakit.Button>
        </div>
        <div className="title-group">
          <h1 className="page-title">Your Cart</h1>
        </div>
        <div style={{ flex: 1 }}></div>
        <nav className="contact-nav" style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
          <div className="nav-items-wrapper" style={{ display: 'flex', alignItems: 'center' }}>
            <a 
              href="/contact_us" 
              className="contact-link"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact_us');
              }}
            >
              Contact us
            </a>
          </div>
        </nav>
      </header>

      <main className="cart-layout" id="main-content">
        {/* IZQUIERDA: Lista de productos */}
        <section className="cart-list-section" aria-label="Products in cart">
          <ul className="cart-list">
            {FAKE_CART.map((item) => (
              <li key={item.id} className="cart-item">
                <img src={item.img} className="cart-item-img" />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>Size: {item.size}</p>
                  <p className="item-price">{item.price.toFixed(2)}€</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <p>Total amount payable: <strong>{total}€</strong></p>
          </div>
        </section>
            
        <div className="cart-divider" aria-hidden="true"></div>

        {/* DERECHA: Pago */}
        <section className="cart-payment-section" aria-label="Payment method">
          <h2 className="section-title">Complete Order</h2>
          
          <div className="field-contact">
            <label id="payment-label">Payment method:</label>
            <Ariakit.SelectProvider defaultValue="Card (Visa/Mastercard)">
              <Ariakit.Select className="combobox-search" aria-labelledby="payment-label" />
              <Ariakit.SelectPopover gutter={4} className="popover">
                <Ariakit.SelectItem className="combobox-item" value="Card (Visa/Mastercard)">Card (Visa/Mastercard)</Ariakit.SelectItem>
                <Ariakit.SelectItem className="combobox-item" value="Paypal">PayPal</Ariakit.SelectItem>
                <Ariakit.SelectItem className="combobox-item" value="Apple Pay">Apple Pay</Ariakit.SelectItem>
              </Ariakit.SelectPopover>
            </Ariakit.SelectProvider>
          </div>

          <Ariakit.Button className="button-primary add-cart-big" onClick={() => alert("¡Thank you for your purchase!")}>
            Pay now
          </Ariakit.Button>
        </section>
      </main>

      <footer className="footer" role="contentinfo">
        <div className="footer-content">
            <p>© 2026 Bisu Bisu Jewelry. All rights reserved.</p>
            <nav aria-label="Footer Navigation">
            <ul className="footer-links">
                <li><a href="/contact_us" onClick={(e) => { e.preventDefault(); navigate('/contact_us'); }}>Contact us</a></li>
                <li><a href="/cart" onClick={(e) => { e.preventDefault(); navigate('/cart'); }}>Cart</a></li>
                <li><a href="/sizes" onClick={(e) => { e.preventDefault(); navigate('/sizes'); }}>Sizes</a></li>
                <li><a href="/about_us" onClick={(e) => { e.preventDefault(); navigate('/about_us'); }}>About Us</a></li>
            </ul>
            </nav>
        </div>
      </footer>
        
    </div>
  );
}