import "./AppSection.css"

const AppSection = () => {
  return (
    <div className="app-section">

      <div className="app-image">
        <img src="/assets/Banner4.svg" alt="App" />
      </div>

      <div className="app-content">
        <h2>Watch Your Delivery At Any Time</h2>

        <p>
          With our app you can view the route of your order,
          from our local headquarters to the place where
          you are. Look for the app now!
        </p>

        <div className="app-buttons">
            {/* <img className="btnImage" src="/assets/apple-logo.png" alt="App Store" /> */}
          <button className="btn">App Store</button>
          <button className="btn">Google Play</button>
        </div>

      </div>

    </div>
  )
}

export default AppSection