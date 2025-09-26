import React from 'react'
import HotDeals from '../pages/home/HotDeals'

import Collections from '../pages/home/Collection'
import Carousel from '../pages/home/Carousel'

import ToastMessage from '../pages/home/ToastMessage'
import Widgets from '../pages/home/Widgets'
import VideoPlayer from '../pages/home/Video'

function Home(props) {

    return (
        <div>
            <Collections />
            <VideoPlayer />
             <ToastMessage /> 
             {/* Mở ra là được */}
            {<Carousel title="Các siêu xe phổ biến được yêu thích" id="1" /> }
            
      
    
            {/* <Carousel title="Top Selling" id="2" />
            <Widgets />     */}
        </div>
    )
} 


export default Home