import React from 'react';

const Navbar = () => {
  return (
    <nav>
      <div className="container">
        <div className="main_menu">
          
          
          <div className="logo">
           
            <img src="" alt="logo" />
          </div>

       
          <div className="menu">
            <ul>
              <li><a href="https://www.instagram.com/riadahmed19/">Welcome</a></li>
              <li><a href="https://www.instagram.com/riadahmed19/">Our Menu</a></li>
              <li><a href="https://www.facebook.com/sinhad18">Franchise</a></li>
              <li><a href="https://www.facebook.com/sinhad18">Contact</a></li>
            </ul>
          </div>

          
          <div className="buttons">
            
       
            <button>
              <a href="https://www.instagram.com/riadahmed19/">
                <img src="./images/Cart icon.svg" alt="cart" />
              </a>
            </button>
            
          
            <button>
              <a href="https://www.google.com/webhp">
                <img src="./images/Search Icon.svg" alt="search" />
              </a>
            </button>
            
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;