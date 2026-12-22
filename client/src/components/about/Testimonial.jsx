const testimonials = [
  {
    quote:
      'PixelMart makes it easy to find pieces that feel polished without trying too hard.',
    name: 'Maya R.',
    role: 'Verified customer',
  },
  {
    quote:
      'The fabrics are comfortable, the fit is effortless, and every order feels thoughtfully chosen.',
    name: 'Jordan K.',
    role: 'Verified customer',
  },
  {
    quote:
      'My new everyday staples are versatile, easy to wear, and have quickly become my favorites.',
    name: 'Aisha T.',
    role: 'Verified customer',
  },
]

function Testimonial() {
  return (
    <section className="testimonial-section">
      <div className="container">
        <div className="testimonial-heading text-center">
          <span className="eyebrow">Customer stories</span>
          <h2>Loved in real life.</h2>
          <p>See why our community keeps coming back for comfort and style.</p>
        </div>

        <div className="row g-4">
          {testimonials.map((testimonial) => (
            <div className="col-md-4" key={testimonial.name}>
              <article className="testimonial-card h-100">
                <div className="testimonial-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
                <blockquote>&ldquo;{testimonial.quote}&rdquo;</blockquote>
                <footer>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </footer>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonial
