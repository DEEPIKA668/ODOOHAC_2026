export type BookingAccommodationDTO = {
  id: string;
  name: string;
  city: string;
  rating: number;
  priceFrom: number;
  currency: string;
  deepLink?: string;
};

export function demoAccommodations(destination: string): BookingAccommodationDTO[] {
  const city = destination.split(",")[0]?.trim() || destination;
  return [
    {
      id: "demo-1",
      name: `${city} Glass Atrium Hotel`,
      city,
      rating: 4.8,
      priceFrom: 189,
      currency: "USD",
    },
    {
      id: "demo-2",
      name: `Neon District Suites · ${city}`,
      city,
      rating: 4.6,
      priceFrom: 142,
      currency: "USD",
    },
    {
      id: "demo-3",
      name: `Harborline Apartments ${city}`,
      city,
      rating: 4.9,
      priceFrom: 210,
      currency: "USD",
    },
  ];
}
