import React, { useState } from "react";

const Testimonials = (): React.JSX.Element => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonials = [
    {
      name: "Kate",
      text:
        "Thymos is thorough, highly informative, gentle and calm. I felt a huge relief to know I had found a doctor who will truly work with me to get to the bottom of any health issue."
    },
    {
      name: "Linda",
      text:
        "I have been battling issues for years, seen several doctors, and Thymos zeroed right in on the problem by listening to my symptoms, studying my bloodwork and examination. They recommended easy to follow dietary changes and prescribed medical grade supplements, which have been transformative. It’s only been two weeks since my first appointment and I‘m feeling so much better."
    },
    {
      name: "Lea",
      text:
        "Anyone involved in any mysterious disease knows the challenges everyone faces. To have a medical team that genuinely care about their patients….it is Priceless. They go above and beyond to make any situation better, no matter what. They make time for everyone, always. Everyone’s situation is different and they treat everyone according to their specific needs and that’s the way it should be. They actually address your situation and it is priceless to be able to live a “normal life”."
    },
    {
      name: "Harry",
      text:
        "Thymos helped me discover the underlying causes of my symptoms and took the time to explain everything in detail and also answer lots of questions. They laid out a simple plan for addressing the causes with dietary changes without prescribing expensive medication."
    }
  ];

  return (
    <section className="testimonials-section">
      <h2 className="testimonials-title">What Our Patients Say</h2>
      <div className="testimonials-carousel">
        <button
          className="testimonial-arrow left"
          onClick={() =>
            setCurrentIndex((prev) =>
              prev > 0 ? prev - 1 : testimonials.length - 1
            )
          }
        >
          ‹
        </button>

        <div
          className="testimonials-wrapper"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {testimonials.map((t, index) => (
            <div key={index} className="testimonial-card">
              <p className="testimonial-text">{t.text}</p>
              <p className="testimonial-name">— {t.name}</p>
            </div>
          ))}
        </div>

        <button
          className="testimonial-arrow right"
          onClick={() =>
            setCurrentIndex((prev) =>
              prev < testimonials.length - 1 ? prev + 1 : 0
            )
          }
        >
          ›
        </button>
      </div>

      <div className="testimonials-dots">
        {testimonials.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(i)}
          />
        ))}
      </div>

      <button
        className="quiz-btn get-started-btn"
        onClick={() =>
          window.open("https://form.jotform.com/250676778229169", "_blank")
        }
      >
        Join The Waitlist
      </button>
    </section>
  );
};

export default Testimonials;
