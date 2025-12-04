import React from "react";
import "./PlaceOrder.css";

const PlaceOrder = () => {
  return (
    <form className="place-order">
      <div className="place-order-left">
        <p className="title">Delivery INformation</p>
        <div className="multi-fields">
          <input type="text" placeholder="First name"/>
          <input type="text" placeholder="Last name"/>
        </div>

        <input type="email" placeholder="Email address" />
        <input type="text" placeholder="street" />

        <div className="multi-fields">
          <input type="text" placeholder="city"/>
          <input type="text" placeholder="state"/>

        </div>

        <div className="multi-fields">
          <input type="text" placeholder="Zip code"/>
          <input type="text" placeholder="country"/>

        </div>

        <input type="text" placeholder="phone"/>

        <div className="place-order-right">
             
        </div>




      </div>
    </form>
  );
};

export default PlaceOrder;
