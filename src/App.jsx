import React from 'react';
import './index.css'; 
import Navbar from './Components/Navbar.jsx';
import Banner from './Components/Banner.jsx';
import ChefSection from './Components/ChefSection.jsx';
import FoodMenu from './Components/FoodMenu.jsx';
import RestaurantInfo from './Components/RestaurantInfo.jsx';
import FranchiseeInfo from './Components/FranchiseeInfo.jsx';

import ClientTestimonials  from './Components/ClientTestimonials.jsx';
import SubscribeSection from './Components/SubscribeSection.jsx';
import MapSection from './Components/MapSection.jsx';
import Footer from './Components/Footer.jsx';



function App() {
  return (
    <div className="App">
      <Navbar />
      <Banner />
      <ChefSection />
      <FoodMenu /> 
      <RestaurantInfo />
      <FranchiseeInfo/>
      <ClientTestimonials  />
      <SubscribeSection />
       <MapSection />
        
      <Footer />
    </div>
  );
}

export default App;
