import React from 'react';
import { navigationItems } from '../data/navigation';

export function Header() {
  return (
    <div>
      <header className="text-white bg-blue-900 pt-2">
        <div className="relative box-border max-w-[1140px] w-full mx-auto px-4">
          <nav className="items-center box-content flex mx-0 pt-0 pb-2 px-0 md:box-border md:mx-auto md:pt-1 md:px-4">
            <div className="items-center flex grow pr-4 py-2">
              <div>
                <span>
                  <a aria-label="Booking.com" href="https://cars.booking.com/?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%253Apl%253Ata%253Ap1%253Ap2%253Aac%253Aap%253Aneg%253Afi%253Atikwd-65526620%253Alp1007967%253Ali%253Adec%253Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" className="relative text-sky-600 box-border inline-flex align-top">
                    <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-7.svg" alt="Icon" className="h-4 md:h-6" />
                  </a>
                </span>
              </div>
            </div>
            <div className="items-center gap-x-2 flex flex-wrap justify-end list-none gap-y-2">
              <span className="block shrink-0 align-middle">
                <button aria-label="Prices in Euro" type="button" className="relative text-base font-medium items-center bg-transparent inline-flex justify-center leading-6 min-h-12 min-w-12 align-middle px-3 py-2 rounded-bl rounded-br rounded-tl rounded-tr">
                  <span className="relative block">EUR</span>
                </button>
              </span>
              <span className="block shrink-0 align-middle">
                <button aria-label="Language: English (US)" type="button" className="relative text-base font-medium items-center bg-transparent inline-flex justify-center leading-6 min-h-12 min-w-12 align-middle px-3 py-2 rounded-bl rounded-br rounded-tl rounded-tr">
                  <span className="relative block">
                    <div className="relative text-xs font-normal items-center bg-zinc-600 box-border flex h-6 justify-center leading-[18px] uppercase w-6 overflow-hidden rounded-full">
                      <picture className="relative bg-neutral-100 bg-no-repeat bg-cover box-border block h-full object-cover w-full overflow-hidden bg-center inset-0">
                        <img src="https://t-cf.bstatic.com/design-assets/assets/v3.160.0/images-flags/Us@3x.png" alt="" role="presentation" className="h-full max-h-full max-w-full object-cover w-full" />
                      </picture>
                    </div>
                  </span>
                </button>
              </span>
              <span className="block shrink-0 align-middle">
                <a aria-label="Customer support" href="https://cars.booking.com/ContactUs.do?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%253Apl%253Ata%253Ap1%253Ap2%253Aac%253Aap%253Aneg%253Afi%253Atikwd-65526620%253Alp1007967%253Ali%253Adec%253Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" className="relative text-base font-medium items-center box-border inline-flex justify-center leading-6 min-h-12 min-w-12 align-middle px-3 py-2 rounded-bl rounded-br rounded-tl rounded-tr">
                  <span className="relative flex fill-white shrink-0 overflow-hidden -mx-3">
                    <span className="block fill-white h-5">
                      <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-8.svg" alt="Icon" className="inline-block h-full align-top" />
                    </span>
                  </span>
                </a>
              </span>
              <div className="shrink-0 max-w-full align-middle">
                <span className="inline-block align-middle">
                  <button aria-label="Your account menu Michal Cohen Genius Level 2" type="button" className="relative font-medium items-center bg-transparent inline-flex justify-center min-h-9 min-w-9 align-middle -mr-2 px-2 py-1 rounded-bl rounded-br rounded-tl rounded-tr">
                    <span className="relative block">
                      <div aria-label="Your account menu Michal Cohen Genius Level 2" className="items-center gap-x-2 flex gap-y-2">
                        <div className="relative text-neutral-800 font-bold items-center bg-yellow-500 box-border flex shrink-0 h-8 justify-center uppercase w-8 border-yellow-500 overflow-hidden rounded-full border-2 border-solid">
                          <picture className="relative bg-neutral-100 bg-no-repeat bg-cover box-border block h-full object-cover w-full overflow-hidden bg-center inset-0">
                            <img src="https://graph.facebook.com/v2.9/10154966578317185/picture?type=square&height=64&width=64" alt="" role="presentation" className="h-full max-h-full max-w-full object-cover w-full" />
                          </picture>
                        </div>
                        <div className="basis-full grow">
                          <div className="font-bold">Michal Cohen</div>
                          <div className="text-xs font-normal leading-[18px]">
                            <div className="items-center gap-x-1 flex flex-wrap gap-y-1">
                              <span className="text-yellow-500 block shrink-0">Genius Level 2</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </span>
                  </button>
                </span>
              </div>
            </div>
          </nav>
          <nav aria-label="What are you looking for?" className="box-content mx-0 pb-2 md:box-border md:mx-auto md:pb-3">
            <div className="relative text-nowrap overflow-hidden -mb-px -mx-4">
              <ul className="[mask-image:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,0.25)_50px,rgb(0,0,0)_100px),linear-gradient(90deg,rgb(0,0,0)_calc(100%_-_100px),rgba(0,0,0,0.25)_calc(100%_-_50px),rgba(0,0,0,0)),linear-gradient(90deg,rgb(0,0,0),rgb(0,0,0))] relative list-none [mask-clip:border-box,border-box,border-box] [mask-composite:add,add,add] [mask-mode:match-source,match-source,match-source] [mask-origin:border-box,border-box,border-box] [mask-repeat:no-repeat,no-repeat,no-repeat] [mask-size:100px_100%,100px_100%,calc(100%_+_200px)_100%] text-nowrap overflow-auto pb-px px-4">
                {navigationItems.map((item, index) => (
                  <li key={item.id} className={index === 0 ? "relative box-border inline-block text-center text-nowrap align-bottom" : "relative box-border inline-block text-center text-nowrap align-bottom pl-1"}>
                    <a href={item.href} className={item.isActive ? "relative font-medium items-center box-border flex justify-center text-nowrap align-top w-full border px-4 py-[11px] rounded-full border-solid border-transparent after:accent-auto after:text-white after:block after:text-sm after:not-italic after:normal-nums after:font-medium after:h-0.5 after:tracking-[normal] after:leading-5 after:list-outside after:list-none after:absolute after:text-center after:indent-[0px] after:normal-case after:text-nowrap after:visible after:border-separate after:-bottom-px after:inset-x-0 after:font-blinkmacsystemfont" : "relative font-medium items-center bg-size-[100%_100%] box-border flex justify-center text-nowrap align-top w-full border px-4 py-[11px] rounded-full border-solid border-white before:accent-auto before:bg-white before:text-white before:block before:text-sm before:not-italic before:normal-nums before:font-medium before:h-full before:tracking-[normal] before:leading-5 before:list-outside before:list-none before:opacity-10 before:absolute before:text-center before:indent-[0px] before:normal-case before:text-nowrap before:visible before:w-full before:rounded-full before:border-separate before:left-0 before:font-blinkmacsystemfont after:accent-auto after:text-white after:block after:text-sm after:not-italic after:normal-nums after:font-medium after:h-0.5 after:tracking-[normal] after:leading-5 after:list-outside after:list-none after:absolute after:text-center after:indent-[0px] after:normal-case after:text-nowrap after:visible after:border-separate after:-bottom-px after:inset-x-0 after:font-blinkmacsystemfont"}>
                      <span className="items-center gap-x-2 flex gap-y-2 text-nowrap">
                        <span className="block fill-white shrink-0 h-5 text-nowrap align-middle">
                          <img src={item.icon} alt="Icon" className="inline-block h-full text-nowrap align-top" />
                        </span>
                        <div className="text-nowrap">
                          <span className="font-normal text-nowrap">{item.label}</span>
                        </div>
                      </span>
                    </a>
                  </li>
                ))}
                <li role="presentation" className="relative box-border hidden text-center text-nowrap align-bottom pl-1">
                  <span className="inline-block text-nowrap align-middle">
                    <button type="button" className="relative font-medium items-center bg-transparent flex justify-center text-nowrap w-full border px-4 py-[11px] rounded-full border-solid border-transparent">
                      More
                      <span className="block fill-white h-4 text-nowrap ml-1">
                        <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-14.svg" alt="Icon" className="inline-block h-full text-nowrap align-top" />
                      </span>
                    </button>
                  </span>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </header>
    </div>
  );
}
