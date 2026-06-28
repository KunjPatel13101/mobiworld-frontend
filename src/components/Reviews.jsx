import React from "react";
import "../css/Reviews.css";
import { FaStar, FaCheckCircle, FaQuoteLeft } from "react-icons/fa";

// import user1 from "../assets/user1.jpg";
// import user2 from "../assets/user2.jpg";
// import user3 from "../assets/user3.jpg";

function Reviews() {
  const reviews = [
    {
      name: "Rahul Sharma",
    //   image: user1,
      review:
        "Amazing quality and fast delivery. Mobi World has the best smartphone deals I’ve ever seen."
    },
    {
      name: "Priya Patel",
            //   image: user2,
      review:
        "Premium service and genuine products. The black theme website feels so modern and luxurious."
    },
    {
      name: "Amit Verma",
      //   image: user3,
      review:
        "I bought my iPhone from here and got the best offer. Totally recommended for mobile lovers."
    }
  ];

  return (
    <section className="reviews">
      <div className="reviews-header">
        <h2>What Our Customers Say</h2>
        <p>Trusted by thousands of happy customers</p>
      </div>

      <div className="reviews-container">
        {reviews.map((review, index) => (
          <div className="review-card" key={index}>
            <FaQuoteLeft className="quote-icon" />

            <div className="review-top">
              {/* <img src={review.image} alt={review.name} /> */}
              <div>
                <h3>{review.name}</h3>
                <span className="verified">
                  <FaCheckCircle /> Verified Buyer
                </span>
              </div>
            </div>

            <div className="stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>

            <p>{review.review}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;