import { HoverExpand_001 } from '@/components/ui/skiper-ui/skiper52';
import React from 'react'

const HowerExpand = () => {
     const images = [
    {
      src: "/path/to/image1.jpg",
      alt: "kg section",
      code: "# 01",
    },
    {
      src: "https://i.pinimg.com/736x/37/dc/1d/37dc1d83c8e7577ebebdfb70ba0fe70b.jpg",
      alt: " class 2 to 5",
      code: "# 02",
    },
    // ... more images
  ];
  return (
    <div className="w-full py-20 relative z-10">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="rounded-2xl overflow-hidden shadow-2xl glass p-4 md:p-8">
           <HoverExpand_001 images={images} className="" />
        </div>
      </div>
    </div>
  )
}

export default HowerExpand
