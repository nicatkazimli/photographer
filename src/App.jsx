import React from 'react'
import { BrowserRouter as Router, Routes,Route,Link } from 'react-router-dom'
import Header from './Layout/Header/Header'
import Home from './Menu/Home/Home'
import About from './Menu/About/About'
import Gallery from './Menu/Gallery/Gallery'
import Contact from './Menu/Contact/Contact'
import './App.css'


const App = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/About' element={<About />} />
        <Route path='/Gallery' element={<Gallery />} />
        <Route path='/Contact' element={<Contact />} />
      </Routes>
    </Router>
  )
}

export default App
