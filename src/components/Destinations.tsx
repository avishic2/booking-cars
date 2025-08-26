import React, { useState } from 'react';
import { destinationTabs } from '../data/destinations';

export function Destinations() {
  const [activeTab, setActiveTab] = useState('cities-israel');
  const [showMore, setShowMore] = useState<Record<string, boolean>>({});

  const toggleShowMore = (tabId: string) => {
    setShowMore(prev => ({ ...prev, [tabId]: !prev[tabId] }));
  };

  const activeTabData = destinationTabs.find(tab => tab.id === activeTab);
  const visibleItems = showMore[activeTab] 
    ? activeTabData?.destinations 
    : activeTabData?.destinations.slice(0, 9);

  return (
    <div className="mb-10 md:mb-16">
      <div className="relative box-border max-w-[1140px] w-full mx-auto px-4">
        <div></div>
        <div></div>
        <div className="items-stretch gap-x-4 flex flex-col list-none gap-y-4">
          <div className="flex flex-col shrink-0">
            <h2 className="text-2xl font-bold leading-8 font-blue_sans">Popular car rental destinations</h2>
            <p className="text-zinc-600 text-base leading-6 mt-1">Explore more options to rent a car for cheap</p>
          </div>
          <nav className="shrink-0">
            <div className="relative text-nowrap overflow-hidden -mb-px -mx-4">
              <ul role="tablist" className="[mask-image:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,0.25)_50px,rgb(0,0,0)_100px),linear-gradient(90deg,rgb(0,0,0)_calc(100%_-_100px),rgba(0,0,0,0.25)_calc(100%_-_50px),rgba(0,0,0,0)),linear-gradient(90deg,rgb(0,0,0),rgb(0,0,0))] relative [mask-clip:border-box,border-box,border-box] [mask-composite:add,add,add] [mask-mode:match-source,match-source,match-source] [mask-origin:border-box,border-box,border-box] [mask-repeat:no-repeat,no-repeat,no-repeat] [mask-size:100px_100%,100px_100%,calc(100%_+_200px)_100%] text-nowrap overflow-auto pb-px px-4">
                {destinationTabs.map((tab, index) => (
                  <li key={tab.id} role="none" className={index === 0 ? "relative text-sky-600 box-border inline-block text-center text-nowrap align-bottom" : "relative box-border inline-block text-center text-nowrap align-bottom pl-1"}>
                    <button
                      type="button"
                      role="tab"
                      className={activeTab === tab.id ? "relative font-medium items-center bg-transparent bg-[linear-gradient(rgba(0,108,228,0.06)),linear-gradient(rgb(255,255,255))] bg-size-[100%_100%,100%_100%] flex justify-center text-nowrap align-top w-full border border-sky-600 bg-[position:0%,0%_0%,0%] px-4 py-[11px] rounded-full border-solid after:accent-auto after:text-sky-600 after:block after:text-sm after:not-italic after:normal-nums after:font-medium after:h-0.5 after:tracking-[normal] after:leading-5 after:list-outside after:list-none after:absolute after:text-center after:indent-[0px] after:normal-case after:text-nowrap after:visible after:border-separate after:-bottom-px after:inset-x-0 after:font-blinkmacsystemfont" : "relative font-medium items-center bg-transparent flex justify-center text-nowrap align-top w-full border px-4 py-[11px] rounded-full border-solid border-transparent after:accent-auto after:text-zinc-900 after:block after:text-sm after:not-italic after:normal-nums after:font-medium after:h-0.5 after:tracking-[normal] after:leading-5 after:list-outside after:list-none after:absolute after:text-center after:indent-[0px] after:normal-case after:text-nowrap after:visible after:border-separate after:-bottom-px after:inset-x-0 after:font-blinkmacsystemfont"}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      <span className="items-center gap-x-2 flex gap-y-2 text-nowrap">
                        <div className="text-nowrap">
                          <span className="font-normal text-nowrap">{tab.label}</span>
                        </div>
                      </span>
                    </button>
                  </li>
                ))}
                <li role="presentation" className="relative box-border hidden text-center text-nowrap align-bottom pl-1">
                  <span className="inline-block text-nowrap align-middle">
                    <button type="button" role="tab" className="relative font-medium items-center bg-transparent flex justify-center text-nowrap w-full border px-4 py-[11px] rounded-full border-solid border-transparent">
                      <span className="block fill-zinc-900 h-4 text-nowrap ml-1">
                        <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-28.svg" alt="Icon" className="inline-block h-full text-nowrap align-top" />
                      </span>
                    </button>
                  </span>
                </li>
              </ul>
            </div>
            <div className="mt-2 pt-4 md:mt-4">
              <div role="tabpanel">
                <div className="items-stretch gap-x-4 flex flex-col h-full gap-y-4">
                  <ul className="items-center box-border clear-both gap-x-6 flex shrink-0 flex-wrap justify-start gap-y-6 pl-0">
                    {visibleItems?.map((destination, index) => (
                      <li key={destination.id} className={index >= 9 ? "box-border clear-both hidden shrink-0 text-left w-[calc(33.3333%_-_16px)] ml-[0%]" : "box-border clear-both shrink-0 text-left w-[calc(33.3333%_-_16px)] ml-[0%]"}>
                        <div className="items-center gap-x-4 flex gap-y-4">
                          <div className="shrink-0">
                            <picture className="relative box-border block h-16 w-16 overflow-hidden rounded-bl rounded-br rounded-tl rounded-tr">
                              <img src={destination.image} alt={destination.alt} className="h-full max-h-full max-w-full object-scale-down w-full" />
                            </picture>
                          </div>
                          <div className="basis-full grow">
                            <div className="items-start gap-x-0.5 flex flex-col h-full gap-y-0.5">
                              <a title={destination.alt} className="relative box-border flex shrink-0 align-top">
                                <div className="font-bold">{destination.name}</div>
                              </a>
                              <div className="text-zinc-600 shrink-0">{destination.locations}</div>
                              <div className="text-zinc-600 shrink-0">
                                Average price of <span className="text-zinc-900 font-bold">{destination.price}</span> per day
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {activeTabData && activeTabData.destinations.length > 9 && (
                    <div className="shrink-0 max-w-full align-middle">
                      <button
                        type="button"
                        className="relative text-sky-600 font-medium items-center bg-transparent inline-flex justify-center min-h-9 min-w-9 align-middle -ml-2 px-2 py-1 rounded-bl rounded-br rounded-tl rounded-tr before:accent-auto before:box-border before:text-sky-600 before:block before:text-sm before:not-italic before:normal-nums before:font-medium before:tracking-[normal] before:leading-5 before:list-outside before:list-none before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:border before:rounded-bl before:rounded-br before:rounded-tl before:rounded-tr before:border-separate before:border-solid before:border-transparent before:inset-0 before:font-blinkmacsystemfont"
                        onClick={() => toggleShowMore(activeTab)}
                      >
                        <span className="relative flex fill-sky-600 shrink-0 overflow-hidden mr-2">
                          <span className="block fill-sky-600 h-4">
                            <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-29.svg" alt="Icon" className="inline-block h-full align-top" />
                          </span>
                        </span>
                        <span className="relative block">
                          {showMore[activeTab] ? 'Show less' : 'Show more'}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
