import React, { useState } from 'react';
import { faqQuestions } from '../data/faqQuestions';

export function FAQ() {
  const [openQuestions, setOpenQuestions] = useState<Set<string>>(new Set());

  const toggleQuestion = (id: string) => {
    const newOpenQuestions = new Set(openQuestions);
    if (newOpenQuestions.has(id)) {
      newOpenQuestions.delete(id);
    } else {
      newOpenQuestions.add(id);
    }
    setOpenQuestions(newOpenQuestions);
  };

  const getAnswerForQuestion = (id: string): string => {
    const answers: Record<string, string> = {
      'cost-week': 'The average cost to rent a car in Israel for a week is around €300-400, depending on the car type, season, and rental company. Economy cars are typically the most affordable option.',
      'cost-month': 'Monthly car rental in Israel typically costs between €800-1200. Long-term rentals often offer better daily rates compared to weekly rentals.',
      'popular-car': 'Economy cars like the Hyundai i10 or similar are the most popular choice in Israel due to their fuel efficiency and affordability. Compact cars are also frequently booked.',
      'small-car-cost': 'Small cars in Israel typically cost between €25-45 per day, making them the most budget-friendly option for travelers.',
      'medium-car-cost': 'Medium-sized cars in Israel usually range from €35-60 per day, offering a good balance of space and affordability.',
      'large-car-cost': 'Large cars in Israel typically cost €50-80 per day, providing more space and comfort for families or groups.',
      'companies-available': 'Major car rental companies available in Israel include Hertz, Avis, Budget, Europcar, Sixt, Enterprise, Alamo, Dollar, and Thrifty, along with local Israeli companies.',
      'cheapest-companies': 'Budget and local Israeli companies often offer the most competitive rates. However, prices can vary significantly based on availability and season.',
      'popular-locations': 'The most popular pick-up locations in Israel are Ben Gurion Airport, Tel Aviv city center, Jerusalem, and Haifa. Airport locations are especially convenient for tourists.',
      'different-location': 'Yes, most car rental companies in Israel allow one-way rentals where you can pick up the car in one city and return it to a different location, though additional fees may apply.',
      'why-booking': 'Booking.com offers competitive prices, a wide selection of vehicles, transparent pricing with no hidden fees, free cancellation on most bookings, and 24/7 customer support.',
      'requirements': 'To rent a car in Israel, you need a valid driving license (international driving permit recommended for tourists), a credit card in the main driver\'s name, and you must meet the minimum age requirement.',
      'age-requirement': 'The minimum age to rent a car in Israel is typically 21 years old, though some companies require drivers to be 23 or 25. Young driver surcharges may apply for drivers under 25.',
      'book-for-others': 'Yes, you can book a rental car for someone else, but the person who will be driving must be present at pick-up with their valid license and credit card.',
      'picking-tips': 'Consider your needs: economy cars for city driving, larger vehicles for families, and check fuel policy, insurance options, and read the terms carefully before booking.',
      'fees-included': 'Basic rental fees are included, but additional costs may apply for extras like GPS, child seats, additional drivers, insurance upgrades, and fuel charges depending on the fuel policy.'
    };
    return answers[id] || 'Answer not available.';
  };

  const midpoint = Math.ceil(faqQuestions.length / 2);
  const leftColumn = faqQuestions.slice(0, midpoint);
  const rightColumn = faqQuestions.slice(midpoint);

  return (
    <div className="mb-10 md:mb-16">
      <div className="relative box-border max-w-[1140px] w-full mx-auto px-4">
        <div></div>
        <div className="items-stretch gap-x-4 flex flex-col list-none gap-y-4">
          <div className="flex flex-col shrink-0">
            <h2 className="text-2xl font-bold leading-8 font-blue_sans">Frequently asked questions</h2>
          </div>
          <div className="items-start box-border clear-both gap-x-4 flex shrink-0 flex-wrap justify-start gap-y-4 md:gap-x-6 md:gap-y-6">
            <div className="box-border clear-both shrink-0 w-[calc(50%_-_8px)] ml-[0%] md:w-[calc(50%_-_12px)]">
              <div className="bg-white box-border border border-neutral-200 overflow-hidden rounded-lg border-solid">
                {leftColumn.map((question, index) => (
                  <div key={question.id}>
                    <div className="m-4">
                      <div>
                        <button
                          type="button"
                          className="items-center bg-transparent flex w-full p-0"
                          onClick={() => toggleQuestion(question.id)}
                        >
                          <span className="block grow">
                            <h3 className="text-base font-bold leading-6">{question.question}</h3>
                          </span>
                          <span className={`block shrink-0 h-6 ml-4 transition-transform duration-200 ${openQuestions.has(question.id) ? 'rotate-180' : ''}`}>
                            <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-27.svg" alt="Icon" className="inline-block h-full align-top" />
                          </span>
                        </button>
                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openQuestions.has(question.id) ? 'max-h-96 mt-4' : 'max-h-0'}`}>
                          <div className="text-zinc-600 leading-6">
                            {getAnswerForQuestion(question.id)}
                          </div>
                        </div>
                      </div>
                    </div>
                    {index < leftColumn.length - 1 && <hr className="bg-neutral-200 h-px" />}
                  </div>
                ))}
              </div>
            </div>
            <div className="box-border clear-both shrink-0 w-[calc(50%_-_8px)] ml-[0%] md:w-[calc(50%_-_12px)]">
              <div className="bg-white box-border border border-neutral-200 overflow-hidden rounded-lg border-solid">
                {rightColumn.map((question, index) => (
                  <div key={question.id}>
                    <div className="m-4">
                      <div>
                        <button
                          type="button"
                          className="items-center bg-transparent flex w-full p-0"
                          onClick={() => toggleQuestion(question.id)}
                        >
                          <span className="block grow">
                            <h3 className="text-base font-bold leading-6">{question.question}</h3>
                          </span>
                          <span className={`block shrink-0 h-6 ml-4 transition-transform duration-200 ${openQuestions.has(question.id) ? 'rotate-180' : ''}`}>
                            <img src="https://c.animaapp.com/meijugjdOCDDfW/assets/icon-27.svg" alt="Icon" className="inline-block h-full align-top" />
                          </span>
                        </button>
                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openQuestions.has(question.id) ? 'max-h-96 mt-4' : 'max-h-0'}`}>
                          <div className="text-zinc-600 leading-6">
                            {getAnswerForQuestion(question.id)}
                          </div>
                        </div>
                      </div>
                    </div>
                    {index < rightColumn.length - 1 && <hr className="bg-neutral-200 h-px" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
