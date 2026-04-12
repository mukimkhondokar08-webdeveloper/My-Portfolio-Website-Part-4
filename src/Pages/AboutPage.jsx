import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import Myself from '../Pages/Myself'
import Education from '../Pages/Education'
import Skills from '../Pages/Skills'


const AboutPage = () => {
  return (
    <>
    
    <Navbar/>
    <section id='services'>
    <Myself/>
    <Education/>
    <Skills/>
    </section>
    <Footer/>
    
    
    </>
  )
}

export default AboutPage