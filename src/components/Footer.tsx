import React from 'react';
import { footerQuickLinks, footerSections } from '../data/footer';

export function Footer() {
  return (
    <div>
      <footer className="bg-neutral-100">
        <div className="bg-white">
          <div className="relative box-border max-w-[1140px] w-full mx-auto p-4 md:px-8">
            <nav aria-label="Quick Links">
              <ul className="items-start gap-x-3 flex flex-wrap list-none gap-y-3 pl-0">
                {footerQuickLinks.map((link) => (
                  <li key={link.id} className="relative flex shrink-0 text-left after:accent-auto after:text-zinc-900 after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-5 after:list-outside after:list-none after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:border-separate after:-right-2 after:bottom-0.5 after:font-blinkmacsystemfont">
                    <a href={link.href} className="relative box-border flex leading-6 mb-[-3px] mt-[-3px]">
                      <span className="block">
                        <div className="text-xs leading-[18px]">{link.label}</div>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <div className="relative box-border max-w-[1140px] w-full mx-auto p-4 md:px-8">
          <div className="items-start gap-x-6 flex flex-wrap justify-between list-none gap-y-6">
            {footerSections.map((section) => (
              <div key={section.id} className="items-stretch gap-x-3 flex flex-col shrink-0 max-w-[196px] gap-y-3">
                <div className="flex flex-col shrink-0">
                  <h3 className="font-bold">{section.title}</h3>
                </div>
                <ul className="shrink-0 pl-0">
                  {section.links.map((link, index) => (
                    <li key={link.id} className={index === section.links.length - 1 ? "items-center block text-left" : "items-center block text-left mb-2"}>
                      <div>
                        <a href={link.href} className="relative box-border inline-flex leading-6 mb-[-3px] mt-[-3px]">
                          <span className="block">
                            <span className="leading-5">{link.label}</span>
                          </span>
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="relative box-border max-w-[1140px] w-full mx-auto pb-4 px-4">
          <div className="items-stretch gap-x-4 flex flex-col h-full list-none gap-y-4">
            <div className="items-center gap-x-3 flex shrink-0 flex-wrap justify-start gap-y-3">
              <span className="block shrink-0 align-middle">
                <button aria-label="Language: English (US)" type="button" className="relative text-base font-medium items-center bg-transparent inline-flex justify-center leading-6 min-h-12 min-w-12 align-middle px-3 py-2 rounded-bl rounded-br rounded-tl rounded-tr">
                  <span className="relative block">
                    <div className="relative text-white text-xs font-normal items-center bg-zinc-600 box-border flex h-6 justify-center leading-[18px] uppercase w-6 overflow-hidden rounded-full">
                      <picture className="relative bg-neutral-100 bg-no-repeat bg-cover box-border block h-full object-cover w-full overflow-hidden bg-center inset-0">
                        <img src="https://t-cf.bstatic.com/design-assets/assets/v3.160.0/images-flags/Us@3x.png" alt="" role="presentation" className="h-full max-h-full max-w-full object-cover w-full" />
                      </picture>
                    </div>
                  </span>
                </button>
              </span>
              <span className="block shrink-0 align-middle">
                <button aria-label="Prices in Euro" type="button" className="relative text-base font-medium items-center bg-transparent inline-flex justify-center leading-6 min-h-12 min-w-12 align-middle px-3 py-2 rounded-bl rounded-br rounded-tl rounded-tr">
                  <span className="relative block">EUR</span>
                </button>
              </span>
            </div>
            <hr className="bg-neutral-200 shrink-0 h-px" />
            <div className="items-center gap-x-0 flex flex-col shrink-0 gap-y-0">
              <div className="text-zinc-600 text-xs shrink-0 leading-[18px] text-center">
                <div>
                  Booking.com Transport Ltd is part of Booking Holdings Inc., the world leader in online travel and related services.
                </div>
                <div></div>
              </div>
              <div className="text-zinc-600 text-xs shrink-0 leading-[18px] text-center">Copyright © 1996–2025 Booking.com™. All rights reserved.</div>
            </div>
            <div className="items-start gap-x-8 flex shrink-0 flex-wrap justify-center gap-y-8">
              <span role="img" aria-label="Booking.com" className="block fill-zinc-900 shrink-0 h-4">
                <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-30.svg" alt="Icon" className="inline-block h-full align-top" />
              </span>
              <span role="img" aria-label="Priceline.com" className="block fill-zinc-900 shrink-0 h-4">
                <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-31.svg" alt="Icon" className="inline-block h-full align-top" />
              </span>
              <span role="img" aria-label="Kayak" className="block fill-zinc-900 shrink-0 h-4">
                <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-32.svg" alt="Icon" className="inline-block h-full align-top" />
              </span>
              <span role="img" aria-label="Agoda" className="block fill-zinc-900 shrink-0 h-4">
                <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-33.svg" alt="Icon" className="inline-block h-full align-top" />
              </span>
              <span role="img" aria-label="OpenTable" className="block fill-zinc-900 shrink-0 h-4">
                <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-34.svg" alt="Icon" className="inline-block h-full align-top" />
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
