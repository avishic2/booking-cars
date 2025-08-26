import React from 'react';
import { geniusRewards } from '../data/geniusRewards';

export function GeniusRewards() {
  return (
    <div className="mb-8 md:mb-10">
      <div className="relative box-border max-w-[1140px] w-full mx-auto px-4">
        <div className="mb-4">
          <div className="items-end gap-x-2 flex list-none gap-y-2">
            <div className="basis-full grow">
              <div className="flex flex-col">
                <h2 className="text-2xl font-bold leading-8 font-blue_sans">Travel more, spend less</h2>
              </div>
            </div>
            <div className="shrink-0">
              <div className="inline-block max-w-full align-middle">
                <a href="https://www.booking.com/genius.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%253Apl%253Ata%253Ap1%253Ap2%253Aac%253Aap%253Aneg%253Afi%253Atikwd-65526620%253Alp1007967%253Ali%253Adec%253Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" className="relative text-sky-600 font-medium items-center box-border inline-flex justify-center min-h-9 min-w-9 align-middle -mr-2 -mb-2 px-2 py-1 rounded-bl rounded-br rounded-tl rounded-tr before:accent-auto before:box-border before:text-sky-600 before:block before:text-sm before:not-italic before:normal-nums before:font-medium before:tracking-[normal] before:leading-5 before:list-outside before:list-none before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:border before:rounded-bl before:rounded-br before:rounded-tl before:rounded-tr before:border-separate before:border-solid before:border-transparent before:inset-0 before:font-blinkmacsystemfont">
                  <span className="relative block">Learn more about your rewards</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="relative -mx-4 -my-2 md:-mx-2">
          <ul role="region" className="relative box-border flex justify-start list-none overflow-x-scroll overflow-y-auto scroll-smooth text-nowrap w-full px-4 py-2 scroll-pl-4 md:[mask-image:linear-gradient(to_right,rgba(0,0,0,0)_0px,rgb(0,0,0)_8px,rgb(0,0,0)_calc(100%_-_8px),rgba(0,0,0,0)_100%)] md:px-2 md:scroll-pl-2">
            {geniusRewards.map((reward, index) => (
              <li key={reward.id} role="group" className={index < 5 ? "box-border shrink-0 snap-start text-left w-[36%] mr-3 md:w-[calc(25%_-_12px)] md:mr-4" : "box-border shrink-0 snap-start text-left w-[36%] md:w-[calc(25%_-_12px)]"}>
                <a href={reward.href} className={reward.isMainCard ? "bg-blue-900 shadow-[rgba(26,26,26,0.16)_0px_2px_8px_0px] box-border block min-h-full border border-blue-900 overflow-hidden p-4 rounded-lg border-solid" : reward.isLocked ? "bg-neutral-100 shadow-[rgba(26,26,26,0.16)_0px_2px_8px_0px] box-border flex min-h-full border border-blue-900 overflow-hidden p-4 rounded-lg border-solid" : "bg-white shadow-[rgba(26,26,26,0.16)_0px_2px_8px_0px] box-border flex min-h-full border border-blue-900 overflow-hidden p-4 rounded-lg border-solid"}>
                  <div className={reward.isMainCard ? "items-stretch gap-x-2 flex flex-col h-full gap-y-2" : "items-stretch gap-x-2 flex flex-col justify-between gap-y-2"}>
                    {reward.isMainCard ? (
                      <>
                        <div className="shrink-0">
                          <span role="img" aria-label="blue Genius logo" className="inline-block fill-zinc-900 h-4">
                            <img src={reward.icon} alt="Icon" className="inline-block h-full align-top" />
                          </span>
                        </div>
                        <div className="text-white shrink-0">{reward.description}</div>
                      </>
                    ) : (
                      <>
                        <div className="items-stretch gap-x-2 flex flex-col shrink-0 gap-y-2">
                          <div className="items-start gap-x-2 flex shrink-0 justify-between gap-y-2">
                            <div className="basis-full grow">
                              <div className="font-bold">{reward.title}</div>
                            </div>
                            <span className={reward.isLocked ? "text-zinc-600 block fill-zinc-600 shrink-0 h-5" : "text-blue-900 block fill-blue-900 shrink-0 h-5"}>
                              <img src={reward.icon} alt="Icon" className="inline-block h-full align-top" />
                            </span>
                          </div>
                          <div className="shrink-0">{reward.description}</div>
                        </div>
                        <div className="items-start gap-x-2 flex shrink-0 flex-wrap gap-y-2"></div>
                      </>
                    )}
                  </div>
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden inset-x-auto md:-inset-x-2">
            <button aria-label="Next" type="button" className="relative font-medium items-center bg-white shadow-[rgba(26,26,26,0.16)_0px_2px_8px_0px] inline-flex justify-center min-h-9 min-w-9 align-middle px-3 py-1 rounded-[50%] before:accent-auto before:box-border before:text-zinc-900 before:block before:text-sm before:not-italic before:normal-nums before:font-medium before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:border before:rounded-[50%] before:border-separate before:border-solid before:border-transparent before:inset-0 before:font-blinkmacsystemfont">
              <span className="relative flex fill-zinc-900 shrink-0 overflow-hidden -mx-3">
                <span className="block fill-zinc-900 h-4">
                  <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-26.svg" alt="Icon" className="inline-block h-full align-top" />
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
