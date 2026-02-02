import "../App.css";


const ServiceItem = ({ icon, title, subtitle }) => {
  return (
    <div className="service-item">
      <div className="icon-box">
        <span>{icon}</span>
      </div>
      <p className="title">{title}</p>
      {subtitle && <p className="subtitle">{subtitle}</p>}
    </div>
  );
};

const Services = () => {
  return (
    <div className="services-container">
      {/* Bills & Recharge */}
      <div className="service-section">
        <div className="left">
          {<h2>Bills & Recharge <img src="u" alt="" /> </h2> }
          <p>Pay your bills & recharge instantly with Justdial</p>
          <a href="#">Explore More</a>
        </div>
           
        <div className="right">
          <ServiceItem icon="📱" title="Mobile" />
          <ServiceItem icon="💡" title="Electricity" />
          <ServiceItem icon="📡" title="DTH" />
          <ServiceItem icon="💧" title="Water" />
          <ServiceItem icon="⛽" title="Gas" />
          <ServiceItem icon="☂️" title="Insurance" />
        </div>
      </div>

      <hr />

      {/* Travel Bookings */}
      <div className="service-section">
        <div className="left">
          <h2>Travel Bookings</h2>
          <p>Instant ticket bookings for your best travel experience</p>
          <a href="#">Explore More</a>
        </div>

        <div className="right five">
          <ServiceItem
            icon="✈️"
            title="Flight"
            subtitle="Powered By Easemytrip.com"
          />
          <ServiceItem
            icon="🚌"
            title="Bus"
            subtitle="Affordable Rides"
          />
          <ServiceItem icon="🚆" title="Train" />
          <ServiceItem
            icon="🏨"
            title="Hotel"
            subtitle="Budget-friendly Stay"
          />
          <ServiceItem
            icon="🚗"
            title="Car Rentals"
            subtitle="Drive Easy Anywhere"
          />
        </div>
      </div>
    </div>
  );
};

export default Services;

