import React from 'react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const pricing = [
    {
      imgUrl: "/pricing.jpg",
      title: "QUARTERLY",
      price: 3000,
      length: 3
    },
    {
      imgUrl: "/pricing.jpg",
      title: "HALF YEARLY",
      price: 5000,
      length: 6
    },
    {
      imgUrl: "/pricing.jpg",
      title: "YEARLY",
      price: 9000,
      length: 12
    }
  ];

  return (
    // ✅ Add id="pricing" so we can scroll to this section
    <section className='pricing' id="pricing">
      <h1>ELITE EDGE FITNESS PLANS</h1>
      <div className="wrapper">
        {pricing.map((element) => {
          return (
            // ✅ Fixed typo: should be element.title (lowercase)
            <div className='card' key={element.title}>
              <img src={element.imgUrl} alt={element.title} />
              <div className="title">
                <h1>{element.title}</h1>
                <h1>PACKAGE</h1>
                <h3>Rs {element.price}</h3>
                <p>for {element.length} Months</p>
              </div>

              <div className='description'>
                <p><Check /> Equipment</p>
                <p><Check /> All day free training</p>
                <p><Check /> Free rest room</p>
                <p><Check /> 24/7 Skilled support</p>
                <p><Check /> 20 days freezing option</p>

                {/* This can later navigate to a checkout or contact form */}
                <Link to="/">Join Now</Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Pricing;
