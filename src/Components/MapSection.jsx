import React from 'react';

const MapSection = () => {
  return (
    <section id="map">
 
      <div className="contaier">
        <div className="map_box">
          
          <div className="map_info">
            <h2>
              <span>Our Restaurants.</span>Where to Find Us?
            </h2>
            <p>
              Want to have a superb meal in an exceptional setting with family, friends or work colleagues, here are the addresses of our restaurants.
            </p>
            <button>
              <a href="https://maps.app.goo.gl/zMRz5bXW9nKdTMLJ6">
                Find The Nearest Cheffest
              </a>
            </button>
          </div>
          
          <div className="location">

            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d724.2150725477022!2d90.36595924132048!3d23.825166650738755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sbd!4v1758826136736!5m2!1sen!2sbd" 
              width="483" 
              height="470" 
              style={{ border: 0, borderRadius: '30px' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default MapSection;
