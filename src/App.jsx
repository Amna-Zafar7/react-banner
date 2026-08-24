import Navbar from "./Components/Navbar/Navbar"
import Banner from "./Components/Banner/Banner"
import About from "./Components/About/About"
import Safety from "./Components/Safety/Safety"
import Services from "./Components/Service/Services"
import "./App.css"
import AppSection from "./Components/AppSection/AppSection"
import Contact from "./Components/Contact/Contact"
import Footer from "./Components/Footer/Footer"
import { BrowserRouter, Route, Routes } from "react-router-dom"

function App() {
  return (
    <div>
{/* <Routes>
  <Route path="/" element={<Banner />} />
  <Route path="/about" element={<About />} />
</Routes> */}

      <Navbar />
      <Banner />
       <About />
       <Safety/>
       <Services/>
       <AppSection/>
       <Contact/>
       <Footer/>
    </div>
  )
}

export default App