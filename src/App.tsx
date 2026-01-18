import * as Ariakit from "@ariakit/react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams } from "react-router-dom";
import SizesPage from "./sizes";
import ContactPage from './contact';
import AboutUsPage from './about_us';
import "./App.css";
import CartPage from "./cart";



// Lista de los productos 
const PRODUCTOS_LISTA = [
  { 
    id: "1", 
    name: "Duo Sculptural Ring", 
    price: "15,00€", 
    desc: "Handcrafted organic design in silver and gold tones.", 
    img: "/images/imagen_1.webp",
    alt: "Close-up of the wavy texture with a two-tone silver and gold finish." 
  },
  { 
    id: "2", 
    name: "Golden Ring", 
    price: "12,00€", 
    desc: "High-quality mirror-effect polished finish.", 
    img: "/images/imagen_2.png",
    alt: "Wide band ring with a smooth high-shine mirror surface." 
  },
  { 
    id: "3", 
    name: "Pearl Necklace", 
    price: "28,00€", 
    desc: "Elegant drop pearl necklace for special occasions.", 
    img: "/images/imagen_3.jpg",
    alt: "Fine chain necklace featuring a single white teardrop-shaped pearl." 
  },
  {
    id: "4", 
    name: "Silver Earrings", 
    price: "20,99€", 
    desc: "Long silver-plated earrings.", 
    img: "/images/imagen_4.webp",
    alt: "Long silver-plated earrings with rectangular interlocking links."
  },
  {
    id: "5", 
    name: "Long Golden Necklace", 
    price: "18,99€", 
    desc: "Fine long chain necklace with a golden padlock pendant. ", 
    img: "/images/imagen_5.webp",
    alt: "Thin long golden chain with a small polished padlock charm."
  },
  {
    id: "6", 
    name: "Golden Drop Bracelet", 
    price: "16,99€", 
    desc: "Bracelet featuring delicate golden drops.", 
    img: "/images/imagen_6.webp",
    alt: "Gold chain bracelet with small dangling round droplet charms."
  },
  {
    id: "7", 
    name: "Golden Earrings", 
    price: "15,99€", 
    desc: "Circular golden earrings.", 
    img: "/images/imagen_7.webp",
    alt: "Thick golden hoop earrings with a secure snap closure."
  },
  {
    id: "8", 
    name: "Pearl Bracelet", 
    price: "14,99€", 
    desc: "Bracelet with large brown pearls.", 
    img: "/images/imagen_8.webp",
    alt: "Stretch bracelet featuring large coffee-colored lustrous pearls."
  },
  {
    id: "9", 
    name: "Golden Flower Earrings", 
    price: "19,99€", 
    desc: "Golden flower-shaped earrings.", 
    img: "/images/imagen_9.jpg",
    alt: "Stud earrings designed with detailed carved golden petals."
  }
];

function MainApp() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <header className="header">
        <div style={{ flex: 1 }}></div> 
        
        <div className="title-group">
          <h1 className="page-title">Bisu Bisu</h1>
          <p className="subtitle">your best jewelry store</p>
        </div>

        <nav className="contact-nav">
          <div className="nav-items-wrapper">
            <a href="#contactUs" className="contact-link" onClick={(e) => {
                e.preventDefault();
                navigate('/contact_us');
              }}>Contact us</a>
            
            <span className="nav-divider" aria-hidden="true"></span>
            
            <button 
              className="icon-button" 
              aria-label="Shopping cart"
              onClick={() => navigate('/cart')
              }
            >
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <main className="content">
        
        <div className="navbar-actions">
          <div className="button-group">
            <Ariakit.Button 
              onClick={() => navigate("/about_us")} 
              className="button-primary"
            >
              About us
            </Ariakit.Button>
            <Ariakit.Button 
              onClick={() => navigate("/sizes")} 
              className="button-primary"
            >
              Sizes
            </Ariakit.Button>
          </div>

          <div className="search-section">
            <Ariakit.ComboboxProvider>
              <Ariakit.ComboboxLabel className="label-search">Search jewelry:</Ariakit.ComboboxLabel>
              <Ariakit.Combobox placeholder="e.g., Earrings" className="combobox-search" />
              <Ariakit.ComboboxPopover gutter={4} sameWidth className="popover">
                <Ariakit.ComboboxItem className="combobox-item" value="Rings">Rings</Ariakit.ComboboxItem>
                <Ariakit.ComboboxItem className="combobox-item" value="Earrings">Earrings</Ariakit.ComboboxItem>
                <Ariakit.ComboboxItem className="combobox-item" value="Necklaces">Necklaces</Ariakit.ComboboxItem>
                <Ariakit.ComboboxItem className="combobox-item" value="Bracelets">Bracelets</Ariakit.ComboboxItem>
              </Ariakit.ComboboxPopover>
            </Ariakit.ComboboxProvider>
          </div>

        </div>

        <section className="hero-section">
          <div className="hero-text">
            <h2 className="hero-title">Elegance in every detail</h2>
            <p>
              Discover our exclusive collection of fine jewelry. Pieces designed 
              to enhance your natural glow with sustainable materials and handcrafted finishes.
              Experience the perfect blend of modern style and timeless sophistication.
            </p>
          </div>

          <div className="hero-image-container">
            <img
              src="https://www.goldmarket.fr/wp-content/uploads/2025/09/d97888eethumbnail-1110x550.jpeg.webp" 
              alt=""  // Technique H67: Si la imagen es decorativa, no poner un alt  
              className="hero-image"
            />
          </div>
        </section>

      </main>

      <section className="products-section" aria-labelledby="products-heading">
        <h2 id="products-heading" className="section-title">Our Collection</h2>
        
        <div className="products-grid">
          {PRODUCTOS_LISTA.map((prod) => (
            <article 
              key={prod.id} 
              className="product-card"
              onClick={() => navigate(`/product/${prod.id}`)} // Navega al detalle
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0} 
              onKeyDown={(e) => e.key === 'Enter' && navigate(`/product/${prod.id}`)}
            >
              <div className="product-image-container"> 
                <img src={prod.img} alt={prod.alt} className="product-img" />
              </div>
              <div className="product-details">
                <h3 className="product-name">{prod.name}</h3>
                <p className="product-desc">{prod.desc}</p>
                <div className="product-footer">
                  <span className="product-price">{prod.price}</span>
                  <Ariakit.Button 
                    className="button-add" 
                    aria-label={`Details of ${prod.name}`}
                  >
                    Product Details
                  </Ariakit.Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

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

function ProductDetails() {
  const { id } = useParams(); // Esto lee el ID de la URL
  const navigate = useNavigate();
  const dialog = Ariakit.useDialogStore();
  const producto = PRODUCTOS_LISTA.find((p) => p.id === id);

  if (!producto) return <div className="container">Item not found</div>;

  const showSizes = 
    producto.name.toLowerCase().includes("ring") || 
    producto.name.toLowerCase().includes("bracelet");

  return (
    <div className="container">
      <a href="#main-content" className="skip-link">Jump to main content</a>
      <header className="header">
        <Ariakit.Button onClick={() => navigate("/")} className="button-primary">
          ← Go back
        </Ariakit.Button>
        <div className="title-group">
          <h1 className="page-title">Bisu Bisu</h1>
        </div>
        <div style={{ flex: 1 }}></div>

        <nav className="contact-nav">
          <div className="nav-items-wrapper">
            <a href="#contactUs" className="contact-link" 
            onClick={(e) => {
                e.preventDefault();
                navigate('/contact_us');
              }}>Contact us</a>
            
            <span className="nav-divider" aria-hidden="true"></span>
            
            <button 
              className="icon-button" 
              aria-label="Shopping cart"
              onClick={() => navigate('/cart')}
            >
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <main className="product-detail-container" id="main-content">
        <div className="detail-image-box">
          <img src={producto.img} alt={producto.alt} className="detail-img-large" />
        </div>

        <div className="detail-info-box">
          <h2 className="detail-title">{producto.name}</h2>
          <p className="detail-price">{producto.price}</p>
          <p className="detail-description">{producto.desc}</p>

          {showSizes && (
            <div className="size-selector-section">
              <p className="label-search" id="size-label">Select your size:</p>
              <Ariakit.SelectProvider defaultValue="M">
                <Ariakit.Select 
                  className="combobox-search" 
                  aria-labelledby="size-label" 
                />
                <Ariakit.SelectPopover gutter={4} className="popover">
                  <Ariakit.SelectItem className="combobox-item" value="XS">XS</Ariakit.SelectItem>
                  <Ariakit.SelectItem className="combobox-item" value="S">S</Ariakit.SelectItem>
                  <Ariakit.SelectItem className="combobox-item" value="M">M</Ariakit.SelectItem>
                  <Ariakit.SelectItem className="combobox-item" value="L">L</Ariakit.SelectItem>
                </Ariakit.SelectPopover>
              </Ariakit.SelectProvider>
            </div>
          )}

          <Ariakit.Button 
            className="button-primary add-cart-big"
            onClick={() => dialog.setOpen(true)}
          >
            Add to cart
          </Ariakit.Button>

          <Ariakit.Dialog 
            store={dialog} 
            className="modal-contact"
          >
            <Ariakit.DialogHeading className="modal-contact-title">
              Product added to cart
            </Ariakit.DialogHeading>
            
            <p className="modal-contact-description">
              Your item has been successfully added to the cart.
            </p>

            <div className="modal-actions">
              <Ariakit.DialogDismiss className="button-primary">
                Continue shopping
              </Ariakit.DialogDismiss>
              
              <button className="button-primary" onClick={() => window.location.href = '/cart'}>
                Go to cart
              </button>
            </div>
          </Ariakit.Dialog>
        </div>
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



export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainApp />} />
        <Route path="/sizes" element={<SizesPage />} />
        <Route path="/about_us" element={<AboutUsPage />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/contact_us" element={<ContactPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </Router>
  );
}