import React from 'react'
import Hero from '../Components/Hero'
import Little from '../Components/Little'
import Services from '../Components/Services'
import AboutUs from '../Components/AboutUs'
import AboutUsNumber from '../Components/AboutUsNumber'
import Allservice from '../Components/Allservice'
import AllServiceCard from '../Components/AllServiceCard'
import AllProjects from '../Components/AllProjects'
import Projects from '../Components/Projects'
import Videos from '../Components/Videos'

function HomePage() {

  return (
    <div>
      <Hero/>
      <Little/>
      <Services/>
      <AboutUs/>
      <AboutUsNumber/>
      <Allservice/>
      <AllServiceCard/>
      <AllProjects/>
      <Projects/>
      <Videos/>
    </div>
  )
}

export default HomePage
