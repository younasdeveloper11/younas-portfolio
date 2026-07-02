import React from 'react';
import Hero from '../components/Hero';
import Main from '../components/Main';
import HomeBlogPreview from '../components/HomeBlogPreview';
import Newsletter from '../components/Newsletter';
import Card from '../components/Card';
import Footer from '../components/Footer';

const Home = () => {
  return (
  <>
   <Hero />
   <Main />
   <HomeBlogPreview />
   <Newsletter />
   <Card />
   <Footer />
  </>
  )
}

export default Home