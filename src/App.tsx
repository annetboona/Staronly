
import './App.css'
import Navbar from './components/Navbar'
import { ContactUs } from './Pages/ContactUs'
import Home from './Pages/Home'
import AboutUs from './Pages/AboutUs'
import Products from './Pages/Products'
import Services from './Pages/Services'
import { Layout } from './components/layout'

function App() {


  return (
    <div className="scroll-smooth">
      <Navbar />
      <main>
        <Home />
        <Products />
        <Services />
        <AboutUs />
        <ContactUs />
      </main>
      <Layout />
    </div>
  )
}

export default App
