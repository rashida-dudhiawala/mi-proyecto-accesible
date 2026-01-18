import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function About() {

    const navigate = useNavigate();
    useEffect(() => {
    document.title = "About us - Bisu Bisu Jewelry";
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
                <h1 className="page-title" style={{ margin: 0 }}>About Us</h1>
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

            <section className="about-us-container" aria-labelledby="about-title">
                <div className="about-content">
                    <div className="about-text">
                    <p>
                        In our atelier, each piece of jewelry is handcrafted with passion and 
                        attention to detail. We specialize in unique designs that combine 
                        traditional techniques with a modern aesthetic, using high-quality 
                        materials to ensure your pieces last a lifetime.
                    </p>
                    <p>
                        Our mission is to create more than just accessories, we create 
                        memories that you can wear every day.
                    </p>
                    </div>

                    <div className="about-image">
                    <img 
                        src="https://img.freepik.com/free-photo/authentic-small-youthful-marketing-agency_23-2150167428.jpg?semt=ais_hybrid&w=740&q=80" 
                        alt="" 
                        className="responsive-img"
                    />
                    </div>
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

export default About;