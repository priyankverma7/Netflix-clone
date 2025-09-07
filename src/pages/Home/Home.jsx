import React from 'react'
import'./Home.css'
import Navbar from '../../components/Navbar/Navbar';
import heroIcon from '../../assets/hero_banner.jpg'
import heroTitle from '../../assets/hero_title.png'
import playIcon from '../../assets/play_icon.png'
import infoIcon from '../../assets/info_icon.png'
import Titlecards from '../../components/Titlecards/Titlecards';
import Footer from '../../components/Footer/Footer';

const Home = () => {
  return (
    <div className='Home'> 
    <Navbar/>
    <div className='hero'>
      <img src={heroIcon} alt=""  className='banner-img'/>
      <div className='hero-caption'>
        <img src={heroTitle} alt=""  className='caption-img'/>
        <p>Discovering his ties to a secret ancient order, a young man living in modern Istanbul embark on a quest to save the city from an immortal enemy.</p>
        <div className='hero-btn'>
          <button className='btn'><img src={playIcon} alt="" />Play</button>
         <button className='btn dark-btn'><img src={infoIcon} alt="" />More Info</button> 
        </div>
        <Titlecards/>
      </div>
    </div>
    <div className='more-cards'>
       <Titlecards title={"Blockbuster Movies"} category={"top_rated"}/>
       <Titlecards title={"Only on Netflix"} category={"popular"}/>
       <Titlecards title={"Upcoming"} category={"upcoming"}/>
       <Titlecards title={"Top Pics for you"}category={"now_playing"}/>
       
    </div>
    <Footer/>
    </div>
    
  )
}

export default Home;