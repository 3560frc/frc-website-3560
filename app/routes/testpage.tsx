import Footer from "src/components/Footer";
import Navbar from "src/components/Navbar";
import Box from "src/components/Box";
import { WolfButton } from "src/components/WolfButton";
import { Instagram, Phone, Mail, Package, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { openDonorPackageModal } from "src/functions/donorPackage";
import Map from "src/components/Map";

export default function ContactPage() {
  return (
    
    <div className="overflow-hidden" >
      <Navbar />
      <div className="relative md:-mt-20 h-[100px] md:h-[200px] px-[45px] lg:px-[125px]">
        <img className="absolute w-full h-full object-cover object-top left-0 top-0 z-0" src="/chinguacousy.jpeg" />
        <div className="bg-black absolute w-full h-full top-0 left-0 opacity-60"></div>
      </div>

    

      <div className="p-5 flex flex-col items-center justify-center bg-[url('public/frcbg.jpg')] bg-cover bg-center">
        
        <hr className="border-white border-t w-full"></hr>
        <div className="flex flex-col p-5 m-5 items-center justify-center">
          <h1 className="font-[Passion_One] text-7xl">Donate Today!</h1>
          <h3 className="pt-2">The Future of Robotics is NOT cheap. We need your help to keep on building and competing!</h3>
          <h3>Your help is only a click away!</h3>
        </div>
        <div>
          
        </div>
        <hr className="border-white border-t w-full"></hr>
      </div>
      
      
      <div className="max-md:p-0 md:py-18 md:px-[45px] lg:px-[125px] grid-cols-[1fr_max(15%,20rem)] max-lg:grid-cols-1 max-md:p-[45px] grid gap-4 gap-[34px_2rem] h-fit lg:h-[36rem]">
        <Map />
        <div>
          <h2 className="font-[Passion_One] text-3xl mb-4">CHINGUACOUSY SS</h2>
          <div className="flex gap-2 lg:gap-3 flex-col [&>*]:inline-grid [&>*]:grid-cols-[2rem_1fr] max-lg:text-sm">
            <a href="https://www.google.com/maps?ll=43.73672,-79.727968&z=15&t=m&hl=en&gl=CA&mapclient=embed&cid=12057085578621343450"><MapPin /> 1370 Williams Pkwy E, Brampton, ON L6S 1V3</a>
            <a href="tel:+19057912400"><Phone /> +1 905-791-2400 ext 515</a>
            <span><Clock /> Weekdays 8:00am - 2:34pm</span>
          </div>
        </div>
      </div>
      <Footer />
    </div>
    
  )
    
}
