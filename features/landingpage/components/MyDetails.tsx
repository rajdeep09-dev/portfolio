import React from 'react'
import { AnimatedNumber_002,
  AnimatedNumber_003,
  
 } from '@/components/ui/skiper-ui/skiper37'
import { div } from 'framer-motion/client'
import { cormorant_garamond, geist, inter, pacifico, playfair_Display, poppins, yatraOne } from '@/lib/fonts'
import { SlidingNumber } from '@/components/motion-primitives/sliding-number'
import CardFlip from '@/components/kokonutui/card-flip'
import ShimmerText from '@/components/kokonutui/shimmer-text'

const MyDetails = () => {
  const data =[
    {
      title:"School Changed",
      subtitle:"koi jyada pasand hi ni aaya",
      value:5,
      numberIn:10,
      emptyRgba: "rgba(255, 99, 132, 0.5)",
       halfRgba: "rgba(255, 99, 132, 0.5)",
       fullRgba: "rgba(255, 99, 132, 0)",
       features: ["aps","ssm","vvm","cps","gic"]
    },
    {
      title:"Highschool Percentage",
       subtitle:"Bhondu tha thoda tab",
      value:70,
       numberIn:10,
        emptyRgba: "rgba(255, 159, 64, 0.5)",
       halfRgba: "rgba(255, 159, 64, 0.5)",
       fullRgba: "rgba(255, 159, 64, 0)",
       features: ["bekar tha padhai me","motivation ni thi","samajh ni aati thi scrience"]

    },
     {
      title:"Inter Percentage",
       subtitle:"mehnat badi kari ladke ne",
      value:86.6,
      numberIn:100.3,
       emptyRgba: "rgba(255, 205, 86, 0.5)",
       halfRgba: "rgba(255, 205, 86, 0.5)",
       fullRgba: "rgba(255, 205, 86, 0)",
          features: ["motivated tha","online study kiya","bus marks kam aaye"]
    },
     {
      title:"Coding Languages Learned",
       subtitle:"thoda thoda sb taste kiya hai",
      value:7,
       numberIn:10,
        emptyRgba: "rgba(57, 255, 20, 0.9)  ",
       halfRgba: "rgba(57, 255, 20, 0.9)  ",
       fullRgba: "rgba(57, 255, 20, 0)  ",
          features: ["python","c","cpp","kotlin","javascript","java","react native"]
    },
     {
      title:"Friends I Have",
       subtitle:"ye duniya bahut matlabi hai",
      value:4,
       numberIn:10,
        emptyRgba: "rgba(153, 102, 255, 0.5)",
       halfRgba: "rgba(153, 102, 255, 0.5)",
       fullRgba: "rgba(153, 102, 255, 0)",
       features: ["thode school ke","thode college ke","thode online"]
    }
    
  ]
  return (
    <div className='w-full py-20 relative z-10'>
        <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex justify-center flex-col mb-12">
                <ShimmerText className='text-4xl md:text-6xl font-bold tracking-tight text-center' text={"MY STATS"} />
            </div>
            
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'>
                {data.map((item,i)=>(
                    <div className='text-white flex flex-col items-center justify-center w-full' key={i}>
                         {/* Wrapped in a div with glass effect if CardFlip doesn't have it,
                             but CardFlip likely has its own styling.
                             Adding a wrapper might break 3D effects if not careful.
                             I'll assume CardFlip is self contained but ensure the grid aligns well.
                         */}
                        <CardFlip
                            description={`${item.value}`}
                            title={item.title}
                            subtitle={item.subtitle}
                            features={item.features}
                        />
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default MyDetails
