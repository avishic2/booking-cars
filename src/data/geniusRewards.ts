export interface GeniusReward {
  readonly id: string;
  readonly title?: string;
  readonly description: string;
  readonly icon: string;
  readonly href: string;
  readonly isMainCard: boolean;
  readonly isLocked: boolean;
}

export const geniusRewards: GeniusReward[] = [
  {
    id: 'main-card',
    description: `Michal, you're at Genius Level 2 in our loyalty program`,
    icon: "https://c.animaapp.com/meijugjdOCDDfW/assets/icon-19.svg",
    href: "https://www.booking.com/genius.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236",
    isMainCard: true,
    isLocked: false
  },
  {
    id: 'stays-discount',
    title: '10–15% discounts on stays',
    description: 'Enjoy discounts at participating properties worldwide',
    icon: "https://c.animaapp.com/meijugjdOCDDfW/assets/icon-20.svg",
    href: "https://www.booking.com/genius.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236",
    isMainCard: false,
    isLocked: false
  },
  {
    id: 'car-discount',
    title: '10–15% discounts on rental cars',
    description: 'Save on select rental cars',
    icon: "https://c.animaapp.com/meijugjdOCDDfW/assets/icon-21.svg",
    href: "https://www.booking.com/genius.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236",
    isMainCard: false,
    isLocked: false
  },
  {
    id: 'free-breakfast',
    title: 'Free breakfasts',
    description: 'Start your day with free breakfast at select options',
    icon: "https://c.animaapp.com/meijugjdOCDDfW/assets/icon-22.svg",
    href: "https://www.booking.com/genius.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236",
    isMainCard: false,
    isLocked: false
  },
  {
    id: 'room-upgrades',
    title: 'Free room upgrades',
    description: 'Upgrade your stay with a better room at no extra cost',
    icon: "https://c.animaapp.com/meijugjdOCDDfW/assets/icon-23.svg",
    href: "https://www.booking.com/genius.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236",
    isMainCard: false,
    isLocked: false
  },
  {
    id: 'level3-stays',
    title: '10–20% discounts on stays',
    description: 'Complete 15 bookings to unlock Genius Level 3',
    icon: "https://c.animaapp.com/meijugjdOCDDfW/assets/icon-24.svg",
    href: "https://www.booking.com/genius.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236",
    isMainCard: false,
    isLocked: true
  },
  {
    id: 'priority-support',
    title: 'Priority support on stays',
    description: 'Complete 15 bookings to unlock Genius Level 3',
    icon: "https://c.animaapp.com/meijugjdOCDDfW/assets/icon-24.svg",
    href: "https://www.booking.com/genius.html?label=en-il-booking-desktop-sD66O*sLIyR37D38rZhp7wS652796016630%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp1007967%3Ali%3Adec%3Adm&sid=1a27ed1c53be59e0f470eb5e1ca2f6fe&aid=2311236",
    isMainCard: false,
    isLocked: true
  }
] as const;
