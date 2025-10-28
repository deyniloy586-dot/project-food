import React from 'react';

const FoodMenu = () => {
  
  const CartIconSVG = (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.5" y="0.5" width="39" height="39" rx="19.5" stroke="white" />
      <path d="M11.6666 11.6666H13.1166C14.0166 11.6666 14.725 12.4416 14.65 13.3333L13.9583 21.6333C13.8416 22.9916 14.9166 24.1583 16.2833 24.1583H25.1583C26.3583 24.1583 27.4083 23.175 27.5 21.9833L27.95 15.7333C28.05 14.35 27 13.225 25.6083 13.225H14.85" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M23.5417 28.3333C24.117 28.3333 24.5833 27.867 24.5833 27.2917C24.5833 26.7164 24.117 26.25 23.5417 26.25C22.9664 26.25 22.5 26.7164 22.5 27.2917C22.5 27.867 22.9664 28.3333 23.5417 28.3333Z" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16.875 28.3333C17.4503 28.3333 17.9167 27.867 17.9167 27.2917C17.9167 26.7164 17.4503 26.25 16.875 26.25C16.2997 26.25 15.8334 26.7164 15.8334 27.2917C15.8334 27.867 16.2997 28.3333 16.875 28.3333Z" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17.5 16.6666H27.5" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <section id="food_menu">
      <div className="food_menu_container">
        <h2>Our Best & Delicious Menu</h2>

        
        <div className="main_menu_item">
          <ul>
            <li><a href="https://www.instagram.com/riadahmed19/">All</a></li>
            <li><a href="https://www.instagram.com/riadahmed19/">Bread</a></li>
            <li><a href="https://www.instagram.com/riadahmed19/">Chiffon & Rolls</a></li>
            <li><a href="https://www.instagram.com/riadahmed19/">Donut</a></li>
            <li><a href="https://www.instagram.com/riadahmed19/">Pastry & Danish</a></li>
            <li><a href="https://www.instagram.com/riadahmed19/">Cakes</a></li>
            <li><a href="https://www.instagram.com/riadahmed19/">Cookies</a></li>
          </ul>
        </div>

        <div className="food_main_menu">

          <div className="food_main_menu2">
            <img src="../images/img2.png" alt="food" />
            <h3>Naan Burger</h3>
            <p>Lorem Ipsum is simply dummy text of the <br />printing and typesetting industry.</p>
            <h4>$1.85</h4>
            <button>
              <a href="https://www.facebook.com/sinhad18"> 
                {CartIconSVG}
              </a>
            </button>
          </div>

          <div className="food_main_menu2">
            <img src="../images/img3.png" alt="food" />
            <h3>Butter Chicken Taco</h3>
            <p>Lorem Ipsum is simply dummy text of the <br />printing and typesetting industry.</p>
            <h4>$1.50</h4>
            <button>
              <a href="https://www.facebook.com/sinhad18"> 
                {CartIconSVG}
              </a>
            </button>
          </div>

          <div className="food_main_menu2">
            <img src="../images/img4.png" alt="food" />
            <h3>Chicken Burger</h3>
            <p>Lorem Ipsum is simply dummy text of the <br />printing and typesetting industry.</p>
            <h4>$2.55</h4>
            <button>
              <a href="https://www.facebook.com/sinhad18"> 
                {CartIconSVG}
              </a>
            </button>
          </div>

          <div className="food_main_menu2">
            <img src="../images/img5.png" alt="food" />
            <h3>3 Layer Burger</h3>
            <p>Lorem Ipsum is simply dummy text of the <br />printing and typesetting industry.</p>
            <h4>$2.85</h4>
            <button>
              <a href="https://www.facebook.com/sinhad18"> 
                {CartIconSVG}
              </a>
            </button>
          </div>

         
          <div className="food_main_menu2">
            <img src="../images/imge6.png" alt="food" />
            <h3>Sandwich</h3>
            <p>Lorem Ipsum is simply dummy text of the <br />printing and typesetting industry.</p>
            <h4>$3.85</h4>
            <button>
              <a href="https://www.facebook.com/sinhad18"> 
                {CartIconSVG}
              </a>
            </button>
          </div>

          
          <div className="food_main_menu2">
            <img src="../images/image 7.png" alt="food" />
            <h3>Cheese Chicken Naan</h3>
            <p>Lorem Ipsum is simply dummy text of the <br />printing and typesetting industry.</p>
            <h4>$2.00</h4>
            <button>
              <a href="https://www.facebook.com/sinhad18">
                {CartIconSVG}
              </a>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default FoodMenu;