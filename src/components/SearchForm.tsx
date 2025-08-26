import React, { useState } from 'react';

export function SearchForm() {
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropOffDifferentLocation, setDropOffDifferentLocation] = useState(false);
  const [driverAged30to65, setDriverAged30to65] = useState(false);
  const [pickupDate, setPickupDate] = useState(new Date('2024-08-22'));
  const [dropoffDate, setDropoffDate] = useState(new Date('2024-08-25'));
  const [showPickupCalendar, setShowPickupCalendar] = useState(false);
  const [showDropoffCalendar, setShowDropoffCalendar] = useState(false);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const handleDateSelect = (date: Date, isPickup: boolean) => {
    if (isPickup) {
      setPickupDate(date);
      setShowPickupCalendar(false);
      // If pickup date is after dropoff date, adjust dropoff date
      if (date >= dropoffDate) {
        const newDropoffDate = new Date(date);
        newDropoffDate.setDate(date.getDate() + 3);
        setDropoffDate(newDropoffDate);
      }
    } else {
      setDropoffDate(date);
      setShowDropoffCalendar(false);
    }
  };

  const generateCalendarDays = (currentDate: Date) => {
    const today = new Date();
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    const current = new Date(startDate);
    
    for (let i = 0; i < 42; i++) {
      days.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    
    return days;
  };

  const [calendarMonth, setCalendarMonth] = useState(new Date());

  const nextMonth = () => {
    setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1));
  };

  const prevMonth = () => {
    setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission
    console.log({
      pickupLocation,
      pickupDate,
      dropoffDate,
      dropOffDifferentLocation,
      driverAged30to65
    });
  };

  return (
    <div className="mb-8 md:mb-10" onClick={(e) => {
      // Close calendars when clicking outside
      if (!e.target.closest('.relative')) {
        setShowPickupCalendar(false);
        setShowDropoffCalendar(false);
      }
    }}>
      <div className="relative box-border max-w-[1140px] w-full mx-auto px-4">
        <div className="-mt-14 md:mt-[-30px]">
          <div>
            <div>
              <form className="items-stretch gap-x-4 flex flex-col h-full list-none gap-y-4" onSubmit={handleSubmit}>
                <div className="items-stretch gap-x-4 flex flex-col shrink-0 h-full gap-y-4">
                  <div className="items-stretch bg-yellow-500 shadow-[rgba(26,26,26,0.16)_0px_2px_8px_0px] gap-x-1 flex flex-col shrink-0 gap-y-1 p-1 rounded-lg md:items-start md:flex-row">
                    <div className="items-stretch gap-x-1 flex flex-col grow gap-y-1 md:items-start md:flex-row">
                      <div className="relative bg-white basis-0 grow shrink-0 rounded-bl rounded-br rounded-tl rounded-tr">
                        <div className="items-center gap-x-2 flex gap-y-2 rounded-bl rounded-br rounded-tl rounded-tr">
                          <div className="basis-full grow rounded-bl rounded-br rounded-tl rounded-tr">
                            <label className="rounded-bl rounded-br rounded-tl rounded-tr">
                              <div className="items-center box-border gap-x-3 flex min-h-12 gap-y-3 w-full pl-3 pr-4 py-1">
                                <span className="text-zinc-600 block fill-zinc-600 shrink-0 h-5">
                                  <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-15.svg" alt="Icon" className="inline-block h-full align-top" />
                                </span>
                                <div className="basis-full grow overflow-hidden">
                                  <div className="text-zinc-600 text-xs flow-root leading-[18px] overflow-hidden">Pick-up location</div>
                                  <span className="text-base flow-root leading-6 overflow-hidden md:text-sm md:leading-5">
                                    <input
                                      role="combobox"
                                      type="text"
                                      name="pickup-location"
                                      placeholder="Airport, city, or station"
                                      value={pickupLocation}
                                      onChange={(e) => setPickupLocation(e.target.value)}
                                      className="text-base bg-transparent leading-6 text-ellipsis w-full p-0 md:text-sm md:leading-5"
                                    />
                                  </span>
                                </div>
                              </div>
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="items-start gap-x-1 flex shrink-0 flex-wrap gap-y-1">
                        <div className="relative bg-white basis-0 grow shrink-0 rounded-bl rounded-br rounded-tl rounded-tr">
                          <div className="items-center gap-x-2 flex gap-y-2 rounded-bl rounded-br rounded-tl rounded-tr">
                            <div className="basis-full grow rounded-bl rounded-br rounded-tl rounded-tr">
                              <button 
                                aria-label="Choose Pick-up Date" 
                                type="button" 
                                className="relative bg-transparent inline-flex align-top w-full bg-[position:0px_0px] p-0 rounded-bl rounded-br rounded-tl rounded-tr"
                                onClick={() => {
                                  setShowPickupCalendar(!showPickupCalendar);
                                  setShowDropoffCalendar(false);
                                }}
                              >
                                <div className="items-center box-border gap-x-3 flex min-h-12 gap-y-3 w-full pl-3 pr-4 py-1">
                                  <span className="text-zinc-600 block fill-zinc-600 shrink-0 h-5">
                                    <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-16.svg" alt="Icon" className="inline-block h-full align-top" />
                                  </span>
                                  <div className="basis-full grow overflow-hidden">
                                    <div className="text-zinc-600 text-xs flow-root leading-[18px] overflow-hidden">Pick-up date</div>
                                    <span className="text-base flow-root leading-6 overflow-hidden md:text-sm md:leading-5">{formatDate(pickupDate)}</span>
                                  </div>
                                </div>
                              </button>
                            </div>
                          </div>
                          {showPickupCalendar && (
                            <div className="absolute bg-white shadow-lg border border-gray-200 rounded-lg p-4 mt-2 z-50 w-80">
                              <div className="flex items-center justify-between mb-4">
                                <button 
                                  type="button" 
                                  onClick={prevMonth}
                                  className="p-2 hover:bg-gray-100 rounded"
                                >
                                  ←
                                </button>
                                <h3 className="font-semibold">
                                  {calendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                                </h3>
                                <button 
                                  type="button" 
                                  onClick={nextMonth}
                                  className="p-2 hover:bg-gray-100 rounded"
                                >
                                  →
                                </button>
                              </div>
                              <div className="grid grid-cols-7 gap-1 mb-2">
                                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                  <div key={day} className="text-center text-sm font-medium text-gray-500 p-2">
                                    {day}
                                  </div>
                                ))}
                              </div>
                              <div className="grid grid-cols-7 gap-1">
                                {generateCalendarDays(calendarMonth).map((day, index) => {
                                  const isCurrentMonth = day.getMonth() === calendarMonth.getMonth();
                                  const isSelected = day.toDateString() === pickupDate.toDateString();
                                  const isPast = day < new Date().setHours(0, 0, 0, 0);
                                  
                                  return (
                                    <button
                                      key={index}
                                      type="button"
                                      onClick={() => !isPast && handleDateSelect(day, true)}
                                      disabled={isPast}
                                      className={`
                                        p-2 text-sm rounded hover:bg-blue-100 transition-colors
                                        ${!isCurrentMonth ? 'text-gray-300' : 'text-gray-900'}
                                        ${isSelected ? 'bg-blue-600 text-white hover:bg-blue-700' : ''}
                                        ${isPast ? 'text-gray-300 cursor-not-allowed' : 'cursor-pointer'}
                                      `}
                                    >
                                      {day.getDate()}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="relative bg-white basis-0 shrink-0 text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                          <div className="items-center gap-x-2 flex gap-y-2 text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                            <div className="basis-full grow text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                              <label aria-label="Pick up time" className="text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                                <div className="items-center box-border gap-x-3 flex min-h-12 gap-y-3 text-nowrap w-full pl-3 pr-4 py-1">
                                  <span className="text-zinc-600 block fill-zinc-600 shrink-0 h-5 text-nowrap">
                                    <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-17.svg" alt="Icon" className="inline-block h-full text-nowrap align-top" />
                                  </span>
                                  <div className="basis-full grow text-nowrap overflow-hidden">
                                    <div className="text-zinc-600 text-xs flow-root leading-[18px] text-nowrap overflow-hidden">Time</div>
                                    <span className="text-base flow-root leading-6 text-nowrap overflow-hidden md:text-sm md:leading-5">10:00 AM</span>
                                  </div>
                                </div>
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="items-start gap-x-1 flex shrink-0 flex-wrap gap-y-1">
                        <div className="relative bg-white basis-0 grow shrink-0 rounded-bl rounded-br rounded-tl rounded-tr">
                          <div className="items-center gap-x-2 flex gap-y-2 rounded-bl rounded-br rounded-tl rounded-tr">
                            <div className="basis-full grow rounded-bl rounded-br rounded-tl rounded-tr">
                              <button 
                                aria-label="Choose Drop-off Date" 
                                type="button" 
                                className="relative bg-transparent inline-flex align-top w-full bg-[position:0px_0px] p-0 rounded-bl rounded-br rounded-tl rounded-tr"
                                onClick={() => {
                                  setShowDropoffCalendar(!showDropoffCalendar);
                                  setShowPickupCalendar(false);
                                }}
                              >
                                <div className="items-center box-border gap-x-3 flex min-h-12 gap-y-3 w-full pl-3 pr-4 py-1">
                                  <span className="text-zinc-600 block fill-zinc-600 shrink-0 h-5">
                                    <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-16.svg" alt="Icon" className="inline-block h-full align-top" />
                                  </span>
                                  <div className="basis-full grow overflow-hidden">
                                    <div className="text-zinc-600 text-xs flow-root leading-[18px] overflow-hidden">Drop-off date</div>
                                    <span className="text-base flow-root leading-6 overflow-hidden md:text-sm md:leading-5">{formatDate(dropoffDate)}</span>
                                  </div>
                                </div>
                              </button>
                            </div>
                          </div>
                          {showDropoffCalendar && (
                            <div className="absolute bg-white shadow-lg border border-gray-200 rounded-lg p-4 mt-2 z-50 w-80">
                              <div className="flex items-center justify-between mb-4">
                                <button 
                                  type="button" 
                                  onClick={prevMonth}
                                  className="p-2 hover:bg-gray-100 rounded"
                                >
                                  ←
                                </button>
                                <h3 className="font-semibold">
                                  {calendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                                </h3>
                                <button 
                                  type="button" 
                                  onClick={nextMonth}
                                  className="p-2 hover:bg-gray-100 rounded"
                                >
                                  →
                                </button>
                              </div>
                              <div className="grid grid-cols-7 gap-1 mb-2">
                                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                  <div key={day} className="text-center text-sm font-medium text-gray-500 p-2">
                                    {day}
                                  </div>
                                ))}
                              </div>
                              <div className="grid grid-cols-7 gap-1">
                                {generateCalendarDays(calendarMonth).map((day, index) => {
                                  const isCurrentMonth = day.getMonth() === calendarMonth.getMonth();
                                  const isSelected = day.toDateString() === dropoffDate.toDateString();
                                  const isPast = day < pickupDate;
                                  
                                  return (
                                    <button
                                      key={index}
                                      type="button"
                                      onClick={() => !isPast && handleDateSelect(day, false)}
                                      disabled={isPast}
                                      className={`
                                        p-2 text-sm rounded hover:bg-blue-100 transition-colors
                                        ${!isCurrentMonth ? 'text-gray-300' : 'text-gray-900'}
                                        ${isSelected ? 'bg-blue-600 text-white hover:bg-blue-700' : ''}
                                        ${isPast ? 'text-gray-300 cursor-not-allowed' : 'cursor-pointer'}
                                      `}
                                    >
                                      {day.getDate()}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="relative bg-white basis-0 shrink-0 text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                          <div className="items-center gap-x-2 flex gap-y-2 text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                            <div className="basis-full grow text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                              <label aria-label="Drop off time" className="text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                                <div className="items-center box-border gap-x-3 flex min-h-12 gap-y-3 text-nowrap w-full pl-3 pr-4 py-1">
                                  <span className="text-zinc-600 block fill-zinc-600 shrink-0 h-5 text-nowrap">
                                    <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-17.svg" alt="Icon" className="inline-block h-full text-nowrap align-top" />
                                  </span>
                                  <div className="basis-full grow text-nowrap overflow-hidden">
                                    <div className="text-zinc-600 text-xs flow-root leading-[18px] text-nowrap overflow-hidden">Time</div>
                                    <span className="text-base flow-root leading-6 text-nowrap overflow-hidden md:text-sm md:leading-5">10:00 AM</span>
                                  </div>
                                </div>
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="shrink-0 min-w-[110px]">
                      <button type="submit" className="relative text-white text-base font-medium items-center bg-transparent inline-flex justify-center leading-6 min-h-12 min-w-12 text-center align-middle w-full px-4 py-2 rounded-bl rounded-br rounded-tl rounded-tr before:accent-auto before:bg-sky-600 before:box-border before:text-white before:block before:text-base before:not-italic before:normal-nums before:font-medium before:tracking-[normal] before:leading-6 before:list-outside before:list-none before:absolute before:text-center before:indent-[0px] before:normal-case before:visible before:border before:border-sky-600 before:rounded-bl before:rounded-br before:rounded-tl before:rounded-tr before:border-separate before:border-solid before:inset-0 before:font-blinkmacsystemfont">
                        <span className="relative block">Search</span>
                      </button>
                    </div>
                  </div>
                  <div className="box-border shrink-0">
                    <div className="items-stretch gap-x-6 flex flex-col-reverse flex-nowrap h-full justify-start gap-y-6 md:items-start md:flex-row md:flex-wrap md:justify-between">
                      <div className="items-start gap-x-6 flex flex-col shrink-0 flex-nowrap gap-y-6 md:items-center md:flex-row md:flex-wrap">
                        <div className="relative shrink-0">
                          <label className="items-start gap-x-2 flex gap-y-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={dropOffDifferentLocation}
                              onChange={(e) => setDropOffDifferentLocation(e.target.checked)}
                              className="sr-only"
                            />
                            <span className={`relative box-border block shrink-0 h-5 w-5 border border-zinc-300 rounded-bl rounded-br rounded-tl rounded-tr border-solid transition-colors ${
                              dropOffDifferentLocation 
                                ? 'bg-zinc-300 text-white' 
                                : 'bg-neutral-100 text-white'
                            }`}>
                              {dropOffDifferentLocation && (
                                <span className="absolute block fill-white h-4 translate-x-[-50.0%] translate-y-[-50.0%] left-2/4 top-2/4">
                                  <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-18.svg" alt="Checkmark" className="inline-block h-full align-top" />
                                </span>
                              )}
                            </span>
                            <span className="block basis-full grow">
                              <div>Drop car off at different location</div>
                            </span>
                          </label>
                        </div>
                        <div className="relative shrink-0">
                          <label className="items-start gap-x-2 flex gap-y-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={driverAged30to65}
                              onChange={(e) => setDriverAged30to65(e.target.checked)}
                              className="sr-only"
                            />
                            <span className={`relative box-border block shrink-0 h-5 w-5 border border-zinc-300 rounded-bl rounded-br rounded-tl rounded-tr border-solid transition-colors ${
                              driverAged30to65 
                                ? 'bg-zinc-300 text-white' 
                                : 'bg-neutral-100 text-white'
                            }`}>
                              {driverAged30to65 && (
                                <span className="absolute block fill-white h-4 translate-x-[-50.0%] translate-y-[-50.0%] left-2/4 top-2/4">
                                  <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-18.svg" alt="Checkmark" className="inline-block h-full align-top" />
                                </span>
                              )}
                            </span>
                            <span className="block basis-full grow">
                              <div>Driver aged 30 – 65?</div>
                            </span>
                          </label>
                        </div>
                      </div>
                      <div className="items-stretch gap-x-2 flex flex-col shrink-0 gap-y-2"></div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
