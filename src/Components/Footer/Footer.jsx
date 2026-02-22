import React from 'react';

function Footer() {
  return (
    <footer className="container-fluid bg-secondary text-light mt-5 pt-4 pb-3">
      <div className="row">

        {/* Shop Info */}
        <div className="col-md-4">
          <h5>Products Shop</h5>
          <p>
            We provide high quality products with the best price.
            Thank you for supporting our shop.
          </p>
        </div>

        {/* Links */}
        <div className="col-md-4">
          <h5>Quick Links</h5>
          <ul className="list-unstyled">
            <li>Home</li>
            <li>Products</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="col-md-4">
          <h5>Contact Us</h5>
          <p>Email: shop@gmail.com</p>
          <p>Phone: +855 123 456 789</p>
          <p>Phnom Penh, Cambodia</p>
        </div>
      </div>

      <hr className="bg-light" />

      <div className="text-center">
        <small>© 2026 Products Shop. All rights reserved.</small>
      </div>
    </footer>
  );
}

export default Footer;
