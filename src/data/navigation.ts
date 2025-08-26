export interface NavigationItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly icon: string;
  readonly isActive: boolean;
}

export const navigationItems: NavigationItem[] = [
  {
    id: 'stays',
    label: 'Stays',
    href: "https://www.booking.com/index.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236&selected_currency=EUR",
    icon: "https://c.animaapp.com/meijugjdOCDDfW/assets/icon-9.svg",
    isActive: true
  },
  {
    id: 'flights',
    label: 'Flights',
    href: '#',
    icon: "https://c.animaapp.com/meijugjdOCDDfW/assets/icon-10.svg",
    isActive: false
  },
  {
    id: 'car-rental',
    label: 'Car rental',
    href: '#',
    icon: "https://c.animaapp.com/meijugjdOCDDfW/assets/icon-11.svg",
    isActive: false
  },
  {
    id: 'activities',
    label: 'Activities',
    href: '#',
    icon: "https://c.animaapp.com/meijugjdOCDDfW/assets/icon-12.svg",
    isActive: false
  },
  {
    id: 'airport-taxis',
    label: 'Airport taxis',
    href: '#',
    icon: "https://c.animaapp.com/meijugjdOCDDfW/assets/icon-13.svg",
    isActive: false
  }
] as const;
