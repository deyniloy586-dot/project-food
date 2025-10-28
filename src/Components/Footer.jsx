import React from 'react';

const Footer = () => {
    
    const logoSvg = (
        <svg width="100" height="94" viewBox="0 0 100 94" fill="none" xmlns="http://www.w3.org/2000/svg">

            <path d="..." fill="white"/> 
         
        </svg>
    );


    const heartSvg = (
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.9469 31.4398C16.9469 31.4398 25.127 26.8617 29.3908 22.8466C33.6546 18.8315 36.3716 14.3294 36.3716 9.54474C36.3716 4.7601 33.6546 0.257926 29.3908 -3.75718C25.127 -7.77233 16.9469 -12.3504 16.9469 -12.3504C16.9469 -12.3504 8.76678 -7.77233 4.50298 -3.75718C0.239185 0.257926 -2.47788 4.7601 -2.47788 9.54474C-2.47788 14.3294 0.239185 18.8315 4.50298 22.8466C8.76678 26.8617 16.9469 31.4398 16.9469 31.4398Z" fill="#FF5E00"/>
            <path d="M32.8554 35.5039C37.1403 31.8062 39.8573 26.304 39.8573 20.1599C39.8573 14.0158 37.1403 8.51363 32.8554 4.81592C28.5705 8.51363 25.8535 14.0158 25.8535 20.1599C25.8535 26.304 28.5705 31.8062 32.8554 35.5039Z" fill="#FF5E00"/>
        </svg>
    );

    return (
        <footer>
            <div className="container">
                
                <div className="footer_main_content">
                
                    <div className="footer_logo_address">
                        <div className="logo">{logoSvg}</div>
                        <p>House: #08, Street: #01, Area: Dhanmondi, City: Dhaka, State: Bangladesh</p>
                        <p>Phone: <a href="tel:+8801700000000">+8801700000000</a></p>
                        <p>Email: <a href="mailto:riadahmedsinhad@gmail.com">riadahmedsinhad@gmail.com</a></p>
                    </div>
                   
                    <div className="quick_links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Our Menu</a></li>
                            <li><a href="#">Blog Post</a></li>
                            <li><a href="#">Testimonials</a></li>
                        </ul>
                    </div>
                    <div className="info_menu">
                        <h4>Information Menu</h4>
                        <ul>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms of Service</a></li>
                            <li><a href="#">Refund Policy</a></li>
                            <li><a href="#">FAQs</a></li>
                        </ul>
                    </div>
                   
                    <div className="legal_information">
                        <h4>Legal Information</h4>
                        <div className="payment">
                            <ul>
                                
                                <li><a href="#">{heartSvg}</a></li> 
                                <li><a href="#">{heartSvg}</a></li> 
                                <li><a href="#">{heartSvg}</a></li> 
                                <li><a href="#">{heartSvg}</a></li> 
                            </ul>
                        </div>
                    </div>
                </div>

               
                <div className="footer-content">
                  
                    <div className="social-links">
                     
                        <a href="https://www.facebook.com/sinhad18/" target="_blank" aria-label="Facebook" rel="noopener noreferrer"><i className="fab fa-facebook-f"></i></a>
                        <a href="https://x.com/riad_ahmed_19" target="_blank" aria-label="Twitter" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
                        <a href="https://www.instagram.com/riad_ahmed_sinhad/" target="_blank" aria-label="Instagram" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
                        <a href="https://github.com/sinhad-riad" target="_blank" aria-label="Github" rel="noopener noreferrer"><i className="fab fa-github"></i></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;