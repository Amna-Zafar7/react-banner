import "./Contact.css"

const Contact = () => {
  return (
    <div className="contact">

      <div className="contact-left">
        <h2>Contact Us From Here</h2>

        <p>
          You can contact us from here, you can write to us,
          call us or visit our service center, we will gladly assist you.
        </p>
      </div>

      <div className="contact-middle">
        <p>📞 Telephone: 123 - 456 - 789</p>
        <p>📧 Email: delivery@email.com</p>
        <p>📍 Location: Planet Earth</p>
      </div>

      <div className="contact-right">
        <button className="contact-btn">Contact Us</button>
      </div>

    </div>
  )
}

export default Contact