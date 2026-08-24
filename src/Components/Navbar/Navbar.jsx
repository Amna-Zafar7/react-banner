import Button from "../CommonComponents/Button"
import "./Navbar.css"

const Navbar = () => {
  return (
    <div className="navbar">
      <h2 className="logo">Delivery</h2>

      <ul className="nav-links">
        <li>Home</li>
        <li>About</li>
        <li>Menu</li>
        <li>Contact</li>
      </ul>

      <Button text="Order Now" />
    </div>
  )
}

export default Navbar