import "./Services.css"

const Services = () => {
  return (
    <div className="services">

      <h2 className="services-title">Some Services We Offer</h2>

      <div className="services-container">

        <div className="service-card">
             <h3>Payment Done</h3>
          <img src="/assets/Card1.svg" alt="Payment" />
          
          <p>Pay with a Visa or PayPal card and without much ado.</p>
          <a href="#">Learn More</a>
        </div>

        <div className="service-card">
            <h3>Find Your Product</h3>
          <img src="/assets/Card2.svg" alt="Find Product" />
         
          <p>We offer sale of products through the Internet.</p>
          <a href="#">Learn More</a>
        </div>

        <div className="service-card">
            <h3>Product Received</h3>
          <img src="/assets/Card3.svg" alt="Receive Product" />
          
          <p>In our app you can see the delay time of your order.</p>
          <a href="#">Learn More</a>
        </div>

      </div>

    </div>
  )
}

export default Services