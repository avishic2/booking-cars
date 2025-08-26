import React from 'react';
import { carRentalCompanies } from '../data/carRentalCompanies';

export function PopularCompanies() {
  return (
    <div className="mb-10 md:mb-16">
      <div className="relative box-border max-w-[1140px] w-full mx-auto px-4">
        <div></div>
        <div className="items-stretch gap-x-6 flex flex-col list-none gap-y-6">
          <div className="flex flex-col shrink-0">
            <h2 className="text-2xl font-bold leading-8 font-blue_sans">Popular rental car companies</h2>
          </div>
          <ul className="items-start gap-x-4 flex shrink-0 flex-wrap justify-between gap-y-4 pl-0 md:justify-start">
            {carRentalCompanies.map((company) => (
              <div key={company.id} role="listitem" className="box-border shrink-0 w-[92px] md:w-[106px]">
                <div className="items-center gap-x-2 flex flex-col h-full gap-y-2">
                  <picture className="relative box-border block shrink-0 border border-neutral-200 overflow-hidden rounded-bl rounded-br rounded-tl rounded-tr border-solid">
                    <img alt="" src={company.logo} role="presentation" className="max-h-full max-w-full object-cover" />
                  </picture>
                  <div className="text-xs shrink-0 leading-[18px]">{company.name}</div>
                </div>
              </div>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
