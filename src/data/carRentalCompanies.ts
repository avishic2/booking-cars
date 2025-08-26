export interface CarRentalCompany {
  readonly id: string;
  readonly name: string;
  readonly logo: string;
}

export const carRentalCompanies: CarRentalCompany[] = [
  { id: 'budget', name: 'Budget', logo: "https://cdn2.rcstatic.com/sp/images/suppliers/62_logo_200.png" },
  { id: 'hertz', name: 'Hertz', logo: "https://cdn2.rcstatic.com/sp/images/suppliers/137_logo_200.png" },
  { id: 'europcar', name: 'Europcar', logo: "https://cdn2.rcstatic.com/sp/images/suppliers/102_logo_200.png" },
  { id: 'thrifty', name: 'Thrifty', logo: "https://cdn2.rcstatic.com/sp/images/suppliers/2931_logo_200.png" },
  { id: 'sixt', name: 'Sixt', logo: "https://cdn2.rcstatic.com/sp/images/suppliers/207_logo_200.png" },
  { id: 'avis', name: 'Avis', logo: "https://cdn2.rcstatic.com/sp/images/suppliers/47_logo_200.png" },
  { id: 'dollar', name: 'Dollar', logo: "https://cdn2.rcstatic.com/sp/images/suppliers/82_logo_200.png" },
  { id: 'alamo', name: 'Alamo', logo: "https://cdn2.rcstatic.com/sp/images/suppliers/17_logo_200.png" },
  { id: 'enterprise', name: 'Enterprise', logo: "https://cdn2.rcstatic.com/sp/images/suppliers/482_logo_200.png" }
] as const;
