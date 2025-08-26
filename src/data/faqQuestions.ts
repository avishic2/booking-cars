export interface FAQQuestion {
  readonly id: string;
  readonly question: string;
}

export const faqQuestions: FAQQuestion[] = [
  { id: 'cost-week', question: 'How much does it cost to rent a car in Israel for a week?' },
  { id: 'cost-month', question: 'How much does it cost to rent a car in Israel for a month?' },
  { id: 'popular-car', question: 'What car do people usually book in Israel?' },
  { id: 'small-car-cost', question: 'How much does it cost to rent small car in Israel?' },
  { id: 'medium-car-cost', question: 'How much does it cost to rent medium car in Israel?' },
  { id: 'large-car-cost', question: 'How much does it cost to rent large car in Israel?' },
  { id: 'companies-available', question: 'What car rental companies are available in Israel?' },
  { id: 'cheapest-companies', question: 'Which companies offer the cheapest car rates in Israel?' },
  { id: 'popular-locations', question: 'Which pick-up locations in Israel are the most popular?' },
  { id: 'different-location', question: 'Can I pick up the car from one location but return it to a different one in in Israel?' },
  { id: 'why-booking', question: 'Why should I book a car rental in Israel with Booking.com?' },
  { id: 'requirements', question: 'What do I need to rent a car?' },
  { id: 'age-requirement', question: 'Am I old enough to rent a car?' },
  { id: 'book-for-others', question: 'Can I book a rental car for someone else?' },
  { id: 'picking-tips', question: 'Any tips for picking the right car?' },
  { id: 'fees-included', question: 'Are all fees included in the rental price?' }
] as const;
