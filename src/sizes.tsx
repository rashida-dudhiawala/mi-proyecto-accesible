import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Sizes() {

  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Ring & Bracelet Sizes - Bisu Bisu Jewelry";
  }, []);

  return (
    <main style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto"}}>
      <header className="header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px' }}>
  
        <nav aria-label="Main" style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <a href="/" className="contact-link" style={{ padding: '10px 0', minWidth: '44px' }}>Home Page</a>
          </div>
        </nav>

        <div style={{ flex: 1, textAlign: 'center' }}>
          <h1 className="page-title" style={{ margin: 0 }}>Sizes</h1>
        </div>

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
            
            <span className="nav-divider" aria-hidden="true" style={{ margin: '0 10px' }}></span>
            
            <button 
              className="icon-button" 
              aria-label="Shopping cart"
              onClick={() => navigate('/cart')}
            >
              <svg 
                width="24" height="24" viewBox="0 0 24 24" fill="none" 
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" 
                strokeLinejoin="round" aria-hidden="true"
              >
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <section aria-labelledby="intro-text">
        <p id="intro-text">Here you can check the measurements of our jewelry to find your perfect fit.</p>

        <h2 id="rings-title" style={{ fontSize: '1.5em', marginTop: '30px' }}>Rings</h2>
        <div style={{ overflowX: 'auto', marginBottom: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '350px' }} aria-labelledby="rings-title">
            <thead>
              <tr style={{ backgroundColor: '#785432', color: '#ffffff' }}>
                <th scope="col" style={{ border: '1px solid #000000', padding: '12px' }}>Size</th>
                <th scope="col" style={{ border: '1px solid #000000', padding: '12px' }}>Centimeters</th>
                <th scope="col" style={{ border: '1px solid #000000', padding: '12px' }}>Price Range</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ border: '1px solid #333', padding: '10px' }}>XS</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>10</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>2 - 5 €</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #333', padding: '10px' }}>S</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>12</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>4 - 8 €</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #333', padding: '10px' }}>M</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>14</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>8 - 12 €</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #333', padding: '10px' }}>L</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>16</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>10 - 14 €</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="bracelets-title" style={{ fontSize: '1.5em', marginTop: '50px' }}>Bracelets</h2>
        <div style={{ overflowX: 'auto', marginBottom: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '350px' }} aria-labelledby="bracelets-title">
            <thead>
              <tr style={{ backgroundColor: '#785432', color: '#ffffff' }}>
                <th scope="col" style={{ border: '1px solid #000000', padding: '12px' }}>Size</th>
                <th scope="col" style={{ border: '1px solid #000000', padding: '12px' }}>Centimeters</th>
                <th scope="col" style={{ border: '1px solid #000000', padding: '12px' }}>Price Range</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ border: '1px solid #333', padding: '10px' }}>XS</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>20</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>8 - 12 €</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #333', padding: '10px' }}>S</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>22</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>10 - 14 €</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #333', padding: '10px' }}>M</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>24</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>12 - 16 €</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #333', padding: '10px' }}>L</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>26</td>
                <td style={{ border: '1px solid #333', padding: '10px' }}>14 - 18 €</td>
              </tr>
            </tbody>
          </table>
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

    </main>
  );
}

export default Sizes;