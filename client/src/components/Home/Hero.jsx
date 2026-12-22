import heroImage from '../../assets/images/fashion-model.jpg'

function Hero() {
  return (
    <>
      <style>{`
        .fashion-hero {
          background: var(--surface);
          color: var(--text);
          min-height: 610px;
          overflow: hidden;
          position: relative;
        }

        .fashion-hero .feature-row {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          padding-top: 1.25rem;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .fashion-hero .hero-title {
          color: var(--text);
          font-size: clamp(3.5rem, 12vw, 11.5rem);
          font-weight: 900;
          letter-spacing: -0.07em;
          line-height: 0.78;
          margin: 2.25rem 0 0;
          position: relative;
          text-align: center;
          text-transform: uppercase;
          white-space: nowrap;
          z-index: 1;
        }

        .fashion-hero .model-wrap {
          bottom: 0;
          height: 88%;
          left: 50%;
          overflow: hidden;
          position: absolute;
          transform: translateX(-50%);
          width: 47%;
          z-index: 2;
        }

        .fashion-hero .model-wrap img {
          height: 100%;
          object-fit: cover;
          object-position: center 35%;
          width: 100%;
        }

        .fashion-hero .hero-copy {
          bottom: 3.25rem;
          left: 1.5rem;
          max-width: 290px;
          position: absolute;
          z-index: 4;
        }

        .fashion-hero .hero-actions {
          bottom: 2.25rem;
          left: 50%;
          position: absolute;
          transform: translateX(-50%);
          z-index: 5;
        }

        .fashion-hero .hero-actions .btn {
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 700;
          padding: 0.8rem 1.5rem;
          text-transform: uppercase;
        }

        .fashion-hero .product-card {
          background: var(--card);
          color: var(--text);
          border-radius: 0.85rem;
          bottom: 7rem;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.18);
          padding: 0.55rem;
          position: absolute;
          right: 2.5rem;
          transform: rotate(8deg);
          width: 180px;
          z-index: 6;
        }

        .fashion-hero .product-card img {
          border-radius: 0.55rem;
          height: 120px;
          object-fit: cover;
          width: 100%;
        }

        @media (max-width: 991.98px) {
          .fashion-hero {
            min-height: 720px;
          }

          .fashion-hero .hero-title {
            font-size: clamp(3.5rem, 12vw, 8rem);
            margin-top: 3.5rem;
          }

          .fashion-hero .model-wrap {
            height: 72%;
            width: 75%;
          }

          .fashion-hero .hero-copy {
            bottom: 7.5rem;
            left: 1.25rem;
          }

          .fashion-hero .hero-actions {
            bottom: 2rem;
            width: 100%;
          }

          .fashion-hero .product-card {
            bottom: 10rem;
            right: 1rem;
            width: 150px;
          }
        }

        @media (max-width: 575.98px) {
          .fashion-hero {
            min-height: 700px;
          }

          .fashion-hero .feature-row {
            font-size: 0.65rem;
          }

          .fashion-hero .hero-title {
            font-size: clamp(2.25rem, 12vw, 5rem);
            margin-top: 3.75rem;
          }

          .fashion-hero .model-wrap {
            height: 68%;
            width: 100%;
          }

          .fashion-hero .hero-copy {
            bottom: 8.5rem;
            max-width: 220px;
          }

          .fashion-hero .product-card {
            bottom: 11rem;
            width: 120px;
          }

          .fashion-hero .product-card img {
            height: 90px;
          }
        }
      `}</style>

      <section className="fashion-hero">
        <div className="container h-100">
          <div className="feature-row">
            <span>Move comfortably</span>
            <span>Live freely</span>
            <span>Feel confident</span>
          </div>

          <h1 className="hero-title">Pure Comfort</h1>

          <div className="model-wrap">
            <img src={heroImage} alt="Fashion model wearing a modern outfit" />
          </div>

          <div className="hero-copy">
            <p className="mb-0 fw-medium">
              Designed for everyday movement. Soft fabrics, relaxed fits, and
              effortless comfort.
            </p>
          </div>

          <div className="hero-actions d-flex flex-wrap justify-content-center gap-2">
            <a className="btn btn-danger" href="/products">
              Shop the collection
            </a>
            <a className="btn btn-outline-dark text-white" href="/categories">
              Explore new arrivals
            </a>
          </div>

          <div className="product-card">
            <img src={heroImage} alt="Featured fashion item" />
            <div className="d-flex justify-content-between align-items-center px-1 pt-2">
              <span className="fw-bold small">Modern Jacket</span>
              <span className="fw-bold small">$79</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Hero
