import * as Ariakit from "@ariakit/react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Contact() {

    const form = Ariakit.useFormStore({ defaultValues: { name: "", email: "",  telephone: "", inquiry: ""} });
    const navigate = useNavigate();

    // Titulo de la página 
    useEffect(() => {
        document.title = "Contact Us - Bisu Bisu Jewelry";
    }, []);

    const isValidEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    form.useSubmit(async (state) => {
        alert(JSON.stringify(state.values));
    });

    form.useValidate((state) => {
        if (!state.values.name) {
            form.setError(form.names.name, "Please, fill out this camp.");
        }
        if (!state.values.email) {
            form.setError(form.names.email, "Please, fill out this camp.");
        }
        else if (!isValidEmail(state.values.email)) {
            form.setError(
                form.names.email, 
                "The email format is incorrect. Please use a format like: name@example.com"
            );
        }
        if (!state.values.inquiry) {
            form.setError(form.names.inquiry, "Please, fill out this camp.");
        }
        if (!state.values.telephone){
            form.setError(form.names.telephone, "Please, fill out this camp.");
        }
    });

    const dialog = Ariakit.useDialogStore();

    form.useSubmit(() => {
        dialog.setOpen(true);           
    });

    return (
        
        <main style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto"}}>
            <a href="#main-content" className="skip-link">Jump to main content</a>
            <header className="header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px' }}>
        
                <nav aria-label="Main" style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <a href="/" className="contact-link" style={{ padding: '10px 0', minWidth: '44px' }}>Home Page</a>
                </div>
                </nav>

                <div style={{ flex: 1, textAlign: 'center' }}>
                <h1 className="page-title" style={{ margin: 0 }}>Contact Us</h1>
                </div>

                <nav className="contact-nav" style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
                <div className="nav-items-wrapper" style={{ display: 'flex', alignItems: 'center' }}>                    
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

            <main id="main-content">
                <Ariakit.Form
                store={form}
                aria-labelledby="add-new-participant"
                className="wrapper-contact"
                >
                    <div className="field-contact">
                        <Ariakit.FormLabel name={form.names.name}>Name</Ariakit.FormLabel>
                        <Ariakit.FormInput
                            name={form.names.name}
                            placeholder="John Doe"
                            className="input-contact"
                            autoComplete="name"
                            required
                        />
                        <Ariakit.FormError name={form.names.name} className="error-contact" />
                    </div>
                    <div className="field-contact">
                        <Ariakit.FormLabel name={form.names.email}>Email</Ariakit.FormLabel>
                        <Ariakit.FormInput
                            type="email"
                            name={form.names.email}
                            placeholder="johndoe@example.com"
                            className="input-contact"
                            autoComplete="email"
                            required
                        />
                        <Ariakit.FormError name={form.names.email} className="error-contact" />
                    </div>
                    <div className="field-contact">
                        <Ariakit.FormLabel name={form.names.telephone}>Telephone</Ariakit.FormLabel>
                        <Ariakit.FormInput
                            type="tel"
                            name={form.names.telephone}
                            placeholder="+34 666 666 666"
                            className="input-contact"
                            autoComplete="tel"
                            required
                        />
                        <Ariakit.FormError name={form.names.telephone} className="error-contact" />
                    </div>
                    <div className="field-contact">
                        <Ariakit.FormLabel name={form.names.inquiry}>Inquiry</Ariakit.FormLabel>
                        <Ariakit.FormInput
                            render={<textarea />}
                            type="text"
                            name={form.names.inquiry}
                            placeholder="Write your inquiry here"
                            className="input-contact-inquiry"
                            required
                        />
                        <Ariakit.FormError name={form.names.inquiry} className="error-contact" />
                    </div>
                    <Ariakit.FormSubmit className="submit-contact-button">
                        Send
                    </Ariakit.FormSubmit>

                    <Ariakit.Dialog store={dialog} className="modal-contact">
                        <Ariakit.DialogHeading className="modal-contact-title">
                            ¡Message Sent!
                        </Ariakit.DialogHeading>
                        <p className="modal-contact-description">
                            Thank you for contacting us. We will get back to you soon.
                        </p>
                        <Ariakit.DialogDismiss className="submit-contact-button">
                            Close
                        </Ariakit.DialogDismiss>
                    </Ariakit.Dialog>

                </Ariakit.Form>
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
        </main>
    );
}

export default Contact