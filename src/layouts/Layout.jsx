import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroSection from '../pages/HeroSection'
import HeroSections from '../components/HeroSections'
import Users from '../components/Users'

const Layout = () => {
  return (
    <div>
      <Header/>
      <Users/>
      <HeroSections/>
      <HeroSection/>
      <Footer/>
    </div>
  )
}

export default Layout
