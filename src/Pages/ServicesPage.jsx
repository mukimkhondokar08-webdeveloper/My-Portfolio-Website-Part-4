import React from 'react'
import Services from '../Components/Services'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import Counterup from '../Pages/CounterUp'
import Clients from '../Components/Clients'
import ServicesOption from './ServicesOption'

const ServicesPage = () => {
  return (
    <>
    
    <Navbar/>
    <section id='services'>
      <ServicesOption/>
     <Services/>
     <Counterup/>
     <Clients/>
    </section>
    <Footer/>
   
    
    
    
    
    
    
    
    
    </>
  )
}

export default ServicesPage