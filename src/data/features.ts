export interface Feature {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
}

export const features: Feature[] = [
  {
    id: 'compare-brands',
    title: 'Compare top car brands',
    description: 'All the leading car rental brands in one place to bring you our best prices',
    icon: "https://t-cf.bstatic.com/design-assets/assets/v3.160.0/illustrations-traveller/CarsCompareBrands.png"
  },
  {
    id: 'transparent-pricing',
    title: 'Transparent pricing',
    description: 'Clear, detailed cost breakdowns for peace of mind',
    icon: "https://t-cf.bstatic.com/design-assets/assets/v3.160.0/illustrations-traveller/CarsTransparentPricing.png"
  },
  {
    id: 'free-cancellation',
    title: 'Free cancellation',
    description: 'Up to 48 hours before pick-up for most bookings',
    icon: "https://t-cf.bstatic.com/design-assets/assets/v3.160.0/illustrations-traveller/FreeCancellation.png"
  }
] as const;
