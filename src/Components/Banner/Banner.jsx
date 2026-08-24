import Button from "../CommonComponents/Button"
import "./Banner.css"

const Banner = () => {
  return (
    <div className="banner">
      <div className="banner-text">
        <h1>Order Products Faster Easier</h1>
        <p>Order your favorite foods at any time and we will deliver them right to where you are.</p>
        <div className="banner-buttons">
          <Button text="Get Started" />
          
        </div>
      </div>
      <div className="banner-image">
        <img src="/assets/Banner1.svg" alt="Banner" />
      </div>
    </div>
  )
}

export default Banner