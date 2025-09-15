import React from 'react'
import CourseFilters from '../Components/CoursFilters'
import CourseRelated from '../Components/CourseRelated'
import SchoolsPartners from '../Components/SchoolsPartners'
import Navbar from '../Components/Navbar'
import CoursesSection from '../Components/CoursesSection'
import TestimonialSection from '../Components/TestimonialSection'
import Footer from '../Components/Footer'

export default function Courses() {
  return (<>
   <Navbar/>
  <CourseFilters></CourseFilters>
  <CoursesSection/>
  <SchoolsPartners></SchoolsPartners>
  <CourseRelated></CourseRelated>
  <TestimonialSection/>
  <Footer/>
  
  
  
  </>
    
  )
}
