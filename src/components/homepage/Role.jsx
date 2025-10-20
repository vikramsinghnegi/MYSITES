
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
export default function Role({ forwardedRef }) {
  
    useGSAP( function(){
    gsap.to('#myImage',{
      rotate:360,
      duration:5,
      repeat: "-1",  
      ease: "linear",

      } )
  })
  return (
    <section ref={forwardedRef} id="about" className="select-none mb-10 mt-9     md:my-[5%]    overflow-hidden nav-change  ">
     
     
      
        <h1 className="text-heading-1 font-[anzo4] font-bold text-secondary-400  leading-[1.25em]  md:leading-[1.08em] p-0">
         I create elevating digital xperiences that inspire and connect with people through development and design. <span className="  ">   <img  id="myImage" className="inline-block " src='https://static.wixstatic.com/media/f1c650_ed71078001ef401889b71537cca76dc4~mv2.png/v1/fill/w_89,h_89,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/cssda-wotd-white.png'/></span>
        

        </h1>
    
    </section>
  );
}
