import React from 'react';
import SectionHeading from './SectionHeading';


const Chef = () => {
  
  const headingTitle = "Why We are Best Food Maker";
  const headingSubtitle = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem </span>scrambled it to make a type specimen book.";
  const foodInfoText = "It is a long established fact that a reader will be distracted layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The normal distribution of letters, as opposed to using 'Content Many desktop publishing packages and web page editors search for 'lorem ipsum' will uncover many web sites still in humour and the like.";
  
  return (
    <section id="Chef">
      <div className="container">

        <SectionHeading 
          title={headingTitle} 
          subtitle={headingSubtitle} 
        />

        <div className="chef_container">
          
          
          <div className="food_info">
            <p>
              {foodInfoText}
              <a href="#">Read More</a>
            </p>
          </div>
          
         
          <div className="image-container">
           
            <img src="../images/chef.jpg" alt="Description of the image" />
            <span className="play-button">▶</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Chef;