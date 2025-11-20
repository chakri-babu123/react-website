import React from "react";
import "./footer.css"; // ← custom styles

export default function Footer() {
  return (
    <footer className="footer-section mt-5 pt-5 pb-4">

      {/* Newsletter Row */}
      <div className="container pb-4 border-bottom">
        <div className="row align-items-center">

          <div className="col-md-6">
            <h5 className="footer-news-title">Join our newsletter for £10 offs</h5>
            <p className="footer-news-text">
              Register now to get latest updates on promotions & coupons.
              Don’t worry, we are not spam!
            </p>
          </div>

          <div className="col-md-6 d-flex justify-content-md-end mt-3 mt-md-0">
            <div className="newsletter-box d-flex w-100">
              <input
                type="email"
                className="form-control footer-email-input"
                placeholder="Enter your email address"
              />
              <button className="btn footer-send-btn">SEND</button>
            </div>
          </div>

        </div>
      </div>

      {/* Links section */}
      <div className="container pt-4 pb-4 border-bottom">
        <div className="row gy-4">

          {/* Do You Need Help */}
          <div className="col-md-3">
            <h6 className="footer-title">Do You Need Help ?</h6>

            <p className="footer-help-text">
              Autolesi enjn syer. Nck danarsk rifcobmna. Nör antpol kynodra mynt.
            </p>

            <p className="footer-help-hours">Monday–Friday: 08am–9pm</p>

            <div className="footer-phone">
              <i className="bi bi-telephone"></i> 0 800 300-353
            </div>

            <div className="footer-email">
              <i className="bi bi-envelope"></i> info@example.com
            </div>
          </div>

          {/* Make Money With Us */}
          <div className="col-md-3">
            <h6 className="footer-title">Make Money with Us</h6>
            <ul className="footer-links list-unstyled">
              <li>Sell on Grogin</li>
              <li>Sell Your Services on Grogin</li>
              <li>Sell on Grogin Business</li>
              <li>Sell Your Apps on Grogin</li>
              <li>Become an Affiliate</li>
              <li>Advertise Your Products</li>
              <li>Become an Blownwe Vendor</li>
            </ul>
          </div>

          {/* Let Us Help You */}
          <div className="col-md-3">
            <h6 className="footer-title">Let Us Help You</h6>
            <ul className="footer-links list-unstyled">
              <li>Accessibility Statement</li>
              <li>Your Orders</li>
              <li>Returns & Replacements</li>
              <li>Shipping Rates & Policies</li>
              <li>Refund and Returns Policy</li>
              <li>Terms and Conditions</li>
              <li>Cookie Settings</li>
              <li>Help Center</li>
            </ul>
          </div>

          {/* Get to Know Us */}
          <div className="col-md-3">
            <h6 className="footer-title">Get to Know Us</h6>
            <ul className="footer-links list-unstyled">
              <li>Careers for Grogin</li>
              <li>About Grogin</li>
              <li>Investor Relations</li>
              <li>Grogin Devices</li>
              <li>Customer Reviews</li>
              <li>Social Responsibility</li>
              <li>Store Locations</li>
            </ul>

            <h6 className="footer-title mt-4">Download our app</h6>

            <div className="d-flex gap-2">
              <img src="/google-play.png" className="store-badge" alt="Google Play" />
              <img src="/app-store.png" className="store-badge" alt="App Store" />
            </div>

            <div className="footer-social mt-3">
              <i className="bi bi-facebook"></i>
              <i className="bi bi-twitter"></i>
              <i className="bi bi-instagram"></i>
              <i className="bi bi-linkedin"></i>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom copyright */}
      <div className="container pt-3">
        <div className="d-flex justify-content-between flex-wrap">

          <div className="footer-copy mb-2">
            Copyright 2025 © Shopstore WooCommerce WordPress Theme.
            Powered by BlackRise Themes.
          </div>

          <div className="footer-bottom-links">
            <a>Terms and Conditions</a>
            <a>Privacy Policy</a>
            <a>Order Tracking</a>
          </div>

        </div>

        <div className="footer-pay-icons mt-2">
          <img src="/visa.png" alt="Visa" />
          <img src="/paypal.png" alt="PayPal" />
          <img src="/skrill.png" alt="Skrill" />
          <img src="/klarna.png" alt="Klarna" />
        </div>

      </div>

    </footer>
  );
}
