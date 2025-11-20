import React from "react";
import "./product-card.css";

export default function ProductCard({ product }) {
  const {
    id,
    name,
    brand,
    image,
    price,
    originalPrice,
    discountPercent,
    rating = 0,
    reviewsCount = 0,
    tags = [],
    inStock = true,
    variantDots = 0,
  } = product;

  const roundedRating = Math.round(rating * 2) / 2;

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(roundedRating)) {
        stars.push(
          <svg key={i} className="star filled" viewBox="0 0 20 20" aria-hidden>
            <path d="M10 1.6l2.6 5.3 5.9.5-4.4 3.9 1.3 5.7L10 14.9 4.6 17 5.9 11.3 1.5 7.4l5.9-.5L10 1.6z" />
          </svg>
        );
      } else if (i === Math.ceil(roundedRating) && roundedRating % 1 !== 0) {
        stars.push(
          <svg key={i} className="star half" viewBox="0 0 20 20" aria-hidden>
            <defs>
              <linearGradient id={`halfGrad-${id || name}`}>
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="#ddd" />
              </linearGradient>
            </defs>
            <path fill={`url(#halfGrad-${id || name})`} d="M10 1.6l2.6 5.3 5.9.5-4.4 3.9 1.3 5.7L10 14.9 4.6 17 5.9 11.3 1.5 7.4l5.9-.5L10 1.6z" />
          </svg>
        );
      } else {
        stars.push(
          <svg key={i} className="star" viewBox="0 0 20 20" aria-hidden>
            <path d="M10 1.6l2.6 5.3 5.9.5-4.4 3.9 1.3 5.7L10 14.9 4.6 17 5.9 11.3 1.5 7.4l5.9-.5L10 1.6z" />
          </svg>
        );
      }
    }
    return stars;
  };

  return (
    <article className="product-card" aria-labelledby={`p-${id || name}`}>
      {/* circular discount badge - top-left */}
      {discountPercent ? (
        <div className="badge circle" title={`${Math.round(discountPercent)}% off`}>
          <span>{Math.round(discountPercent)}%</span>
        </div>
      ) : null}

      {/* wishlist heart (small outlined circle) */}
      <button className="wishlist-btn outlined" aria-label="Add to wishlist">
        <svg viewBox="0 0 24 24" className="heart-svg" width="14" height="14" aria-hidden>
          <path d="M12 21s-7.5-4.5-9.2-7.2C1.9 11 4 7 7.5 7c1.9 0 3.2 1.3 4.5 2.8 1.3-1.5 2.6-2.8 4.5-2.8C20 7 22.1 11 21.2 13.8 19.5 16.5 12 21 12 21z" />
        </svg>
      </button>

      <div className="image-wrap">
        {image ? (
          <img src={image} alt={name} className="product-image" />
        ) : (
          <div className="image-placeholder">No Image</div>
        )}

        {variantDots > 0 && (
          <div className="variant-dots" aria-hidden>
            {Array.from({ length: variantDots }).map((_, i) => (
              <span key={i} className={`dot ${i === 0 ? "active" : ""}`} />
            ))}
          </div>
        )}
      </div>

      <div className="card-body">
        <div className="tags-row">
          {tags.map((t) => (
            <span key={t} className={`tag ${t.toLowerCase() === "organic" ? "organic" : ""}`}>{t}</span>
          ))}
        </div>

        <h4 id={`p-${id || name}`} className="title" title={name}>
          {name}
        </h4>

        <div className="brand">{brand}</div>

        <div className="rating-row">
          <div className="stars" aria-hidden>{renderStars()}</div>
          <div className="reviews"> {reviewsCount} </div>
        </div>

        <div className="price-row">
          <div className="current-price">₹{price}</div>
          {originalPrice && originalPrice > price ? (
            <div className="original-price">₹{originalPrice}</div>
          ) : null}
        </div>

        <div className="card-footer">
          <button className="add-cart" aria-label={`Add ${name} to cart`}>
            <svg viewBox="0 0 24 24" className="cart-icon" aria-hidden>
              <path d="M7 4h-2l-1 2h2l3.6 7.59-1.35 2.45A1 1 0 0 0 10 18h8v-2H10.42c-.14 0-.25-.07-.31-.19L9.1 14h7.45a1 1 0 0 0 .92-.62L20.9 7H6.2"/>
            </svg>
            <span className="cart-text">IN STOCK</span>
          </button>

          <div className={`stock-label ${inStock ? "in" : "out"}`}>
            {inStock ? "IN STOCK" : "OUT OF STOCK"}
          </div>
        </div>
      </div>
    </article>
  );
}
