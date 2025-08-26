import React from 'react';
import { features } from '../data/features';

export function Features() {
  return (
    <div className="mb-10 md:mb-16">
      <div></div>
      <div></div>
      <div className="bg-neutral-100 py-6 md:py-16">
        <div className="relative box-border max-w-[1140px] w-full mx-auto px-4">
          <ul className="items-center box-border clear-both gap-x-4 flex flex-wrap justify-start list-none gap-y-4 pl-0 md:gap-x-8 md:gap-y-8">
            {features.map((feature) => (
              <li key={feature.id} className="box-border clear-both shrink-0 text-left w-full ml-[0%] md:w-[calc(33.3333%_-_21.3333px)]">
                <div className="items-center gap-x-4 flex gap-y-4">
                  <div className="shrink-0">
                    <picture className="relative box-border block h-20 w-20 overflow-hidden">
                      <img src={feature.icon} alt="" role="presentation" className="aspect-[auto_80_/_80] h-full max-h-full max-w-full object-scale-down w-full" />
                    </picture>
                  </div>
                  <div className="basis-full grow">
                    <div className="flex flex-col">
                      <h3 className="text-base font-bold leading-6">{feature.title}</h3>
                      <p className="text-zinc-600">{feature.description}</p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
