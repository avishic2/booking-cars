export interface FooterLink {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

export interface FooterSection {
  readonly id: string;
  readonly title: string;
  readonly links: FooterLink[];
}

export const footerQuickLinks: FooterLink[] = [
  { id: 'countries', label: 'Countries', href: "https://www.booking.com/country.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'regions', label: 'Regions', href: "https://www.booking.com/region.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'cities', label: 'Cities', href: "https://www.booking.com/city.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'districts', label: 'Districts', href: "https://www.booking.com/district.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'airports', label: 'Airports', href: "https://www.booking.com/airport.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'hotels', label: 'Hotels', href: "https://www.booking.com/hotel/index.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'places-of-interest', label: 'Places of interest', href: "https://www.booking.com/landmark.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'vacation-homes', label: 'Vacation Homes', href: "https://www.booking.com/booking-home/index.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'apartments', label: 'Apartments', href: "https://www.booking.com/apartments/index.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'resorts', label: 'Resorts', href: "https://www.booking.com/resorts/index.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'villas', label: 'Villas', href: "https://www.booking.com/villas/index.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'hostels', label: 'Hostels', href: "https://www.booking.com/hostels/index.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'bnbs', label: 'B&Bs', href: "https://www.booking.com/bed-and-breakfast/index.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'guest-houses', label: 'Guest Houses', href: "https://www.booking.com/guest-house/index.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'unique-places', label: 'Unique places to stay', href: "https://www.booking.com/accommodations.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'all-destinations', label: 'All destinations', href: "https://www.booking.com/destination.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'all-flight-destinations', label: 'All flight destinations', href: "https://www.booking.com/flights/sitemap.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'all-car-rental', label: 'All car rental locations', href: "https://www.booking.com/cars/sitemap.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'all-vacation-destinations', label: 'All vacation destinations', href: "https://www.booking.com/holidays/sitemap.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'discover', label: 'Discover', href: "https://www.booking.com/discover.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'reviews', label: 'Reviews', href: "https://www.booking.com/reviews.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
  { id: 'monthly-stays', label: 'Discover monthly stays', href: "https://www.booking.com/extended-stays/index.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" }
] as const;

export const footerSections: FooterSection[] = [
  {
    id: 'support',
    title: 'Support',
    links: [
      { id: 'covid-faqs', label: 'Coronavirus (COVID-19) FAQs', href: "https://www.booking.com/covid_19.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'manage-trips', label: 'Manage your trips', href: "https://secure.booking.com/myreservations.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'customer-service', label: 'Customer Service help', href: "https://cars.booking.com/ContactUs.do?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'safety-resource', label: 'Safety Resource Center', href: "https://www.booking.com/trust_and_safety.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" }
    ]
  },
  {
    id: 'discover',
    title: 'Discover',
    links: [
      { id: 'genius-loyalty', label: 'Genius loyalty program', href: "https://www.booking.com/genius.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'seasonal-deals', label: 'Seasonal and holiday deals', href: "https://www.booking.com/deals/index.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'travel-articles', label: 'Travel articles', href: "https://www.booking.com/articles.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'booking-business', label: 'Booking.com for Business', href: "https://business.booking.com/?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'car-rental', label: 'Car rental', href: "https://www.booking.com/cars/index.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236&affiliateCode=booking-com&adplat=footer" },
      { id: 'flight-finder', label: 'Flight finder', href: '#' }
    ]
  },
  {
    id: 'terms-settings',
    title: 'Terms and settings',
    links: [
      { id: 'privacy-cookies', label: 'Privacy & cookies', href: "https://cars.booking.com/PrivacyPolicy.do?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'terms-conditions', label: 'Terms & conditions', href: "https://www.booking.com/content/terms.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'accessibility', label: 'Accessibility Statement', href: "https://www.booking.com/content/accessibility_statement.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'partner-dispute', label: 'Partner dispute', href: "https://secure.booking.com/content/complaints.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'modern-slavery', label: 'Modern Slavery Statement', href: "https://www.bookingholdings.com/modern-slavery-statement/?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'human-rights', label: 'Human Rights Statement', href: "https://www.bookingholdings.com/about/compliance-and-ethics/human-rights/?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" }
    ]
  },
  {
    id: 'partners',
    title: 'Partners',
    links: [
      { id: 'extranet-login', label: 'Extranet login', href: '#' },
      { id: 'partner-help', label: 'Partner help', href: '#' },
      { id: 'list-property', label: 'List your property', href: "https://join.booking.com/?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236&lang=en-us&utm_medium=frontend&utm_source=footer_menu" },
      { id: 'become-affiliate', label: 'Become an affiliate', href: '#' }
    ]
  },
  {
    id: 'about',
    title: 'About',
    links: [
      { id: 'about-booking', label: 'About Booking.com', href: "https://www.booking.com/content/about.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'how-we-work', label: 'How We Work', href: "https://www.booking.com/content/how_we_work.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'sustainability', label: 'Sustainability', href: "https://www.sustainability.booking.com/?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'press-center', label: 'Press center', href: "https://news.booking.com/he-il?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'careers', label: 'Careers', href: "https://careers.booking.com/?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'investor-relations', label: 'Investor relations', href: "https://www.bookingholdings.com/?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" },
      { id: 'corporate-contact', label: 'Corporate contact', href: "https://www.booking.com/content/contact-us.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236" }
    ]
  }
] as const;
