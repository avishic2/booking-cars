import React from 'react';

export function HeroSection() {
  return (
    <div className="text-white bg-blue-900 pt-6 pb-20 md:pt-16 md:pb-[62px]">
      <div className="relative box-border max-w-[1140px] w-full mx-auto px-4">
        <h1 className="text-[32px] font-extrabold leading-10 font-blue_sans md:text-5xl md:leading-[62px]">Car rentals for any kind of trip</h1>
        <p className="text-xl leading-7 mt-1 font-blue_sans md:text-2xl md:leading-8">Great cars at great prices from the biggest rental companies</p>
      </div>
    </div>
  );
}
