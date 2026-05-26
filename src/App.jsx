import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import List from './components/List'
import Home from './pages/Home'
import About from './pages/About'
import SignUP from './pages/SignUP'


function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
         <Route path="/signup" element={<SignUP />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
