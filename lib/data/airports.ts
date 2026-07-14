export type Airport = {
  code: string;
  city: string;
  country: string;
  name: string;
};

export const popularAirports: Airport[] = [
  { code: "NYC", city: "New York", country: "United States", name: "All airports" },
  { code: "LAX", city: "Los Angeles", country: "United States", name: "Los Angeles Intl" },
  { code: "CHI", city: "Chicago", country: "United States", name: "All airports" },
  { code: "MIA", city: "Miami", country: "United States", name: "Miami Intl" },
  { code: "SFO", city: "San Francisco", country: "United States", name: "San Francisco Intl" },
  { code: "DFW", city: "Dallas", country: "United States", name: "Dallas/Fort Worth Intl" },
  { code: "SEA", city: "Seattle", country: "United States", name: "Seattle-Tacoma Intl" },
  { code: "BOS", city: "Boston", country: "United States", name: "Logan Intl" },
  { code: "WAS", city: "Washington D.C.", country: "United States", name: "All airports" },
  { code: "LAS", city: "Las Vegas", country: "United States", name: "Harry Reid Intl" },
  { code: "HNL", city: "Honolulu", country: "United States", name: "Daniel K. Inouye Intl" },
  { code: "DEN", city: "Denver", country: "United States", name: "Denver Intl" },
  { code: "ATL", city: "Atlanta", country: "United States", name: "Hartsfield-Jackson Intl" },
  { code: "PHL", city: "Philadelphia", country: "United States", name: "Philadelphia Intl" },
  { code: "SAN", city: "San Diego", country: "United States", name: "San Diego Intl" },
  { code: "PHX", city: "Phoenix", country: "United States", name: "Sky Harbor Intl" },
  { code: "TPA", city: "Tampa", country: "United States", name: "Tampa Intl" },
  { code: "AUS", city: "Austin", country: "United States", name: "Austin-Bergstrom Intl" },
  { code: "HOU", city: "Houston", country: "United States", name: "All airports" },
  { code: "PDX", city: "Portland", country: "United States", name: "Portland Intl" },
  { code: "LON", city: "London", country: "United Kingdom", name: "All airports" },
  { code: "PAR", city: "Paris", country: "France", name: "All airports" },
  { code: "ROM", city: "Rome", country: "Italy", name: "All airports" },
  { code: "MAD", city: "Madrid", country: "Spain", name: "All airports" },
  { code: "BER", city: "Berlin", country: "Germany", name: "All airports" },
  { code: "AMS", city: "Amsterdam", country: "Netherlands", name: "Schiphol" },
  { code: "FCO", city: "Rome", country: "Italy", name: "Fiumicino" },
  { code: "DUB", city: "Dublin", country: "Ireland", name: "Dublin Airport" },
  { code: "LIS", city: "Lisbon", country: "Portugal", name: "Lisbon Airport" },
  { code: "BCN", city: "Barcelona", country: "Spain", name: "Barcelona-El Prat" },
  { code: "IST", city: "Istanbul", country: "Turkey", name: "All airports" },
  { code: "DXB", city: "Dubai", country: "United Arab Emirates", name: "Dubai Intl" },
  { code: "DOH", city: "Doha", country: "Qatar", name: "Hamad Intl" },
  { code: "SIN", city: "Singapore", country: "Singapore", name: "Changi" },
  { code: "BKK", city: "Bangkok", country: "Thailand", name: "Suvarnabhumi" },
  { code: "KUL", city: "Kuala Lumpur", country: "Malaysia", name: "Kuala Lumpur Intl" },
  { code: "JKT", city: "Jakarta", country: "Indonesia", name: "All airports" },
  { code: "DPS", city: "Denpasar", country: "Indonesia", name: "Ngurah Rai Intl" },
  { code: "TYO", city: "Tokyo", country: "Japan", name: "All airports" },
  { code: "NRT", city: "Tokyo", country: "Japan", name: "Narita Intl" },
  { code: "HND", city: "Tokyo", country: "Japan", name: "Haneda Airport" },
  { code: "SEL", city: "Seoul", country: "South Korea", name: "All airports" },
  { code: "HKG", city: "Hong Kong", country: "Hong Kong", name: "Hong Kong Intl" },
  { code: "SYD", city: "Sydney", country: "Australia", name: "Kingsford Smith" },
  { code: "MEL", city: "Melbourne", country: "Australia", name: "Melbourne Airport" },
  { code: "AKL", city: "Auckland", country: "New Zealand", name: "Auckland Airport" },
  { code: "CUN", city: "Cancun", country: "Mexico", name: "Cancun Intl" },
  { code: "MEX", city: "Mexico City", country: "Mexico", name: "Benito Juarez Intl" },
  { code: "BOG", city: "Bogota", country: "Colombia", name: "El Dorado Intl" },
  { code: "GRU", city: "Sao Paulo", country: "Brazil", name: "Guarulhos Intl" },
  { code: "EZE", city: "Buenos Aires", country: "Argentina", name: "Ministro Pistarini" },
  { code: "CAI", city: "Cairo", country: "Egypt", name: "Cairo Intl" },
  { code: "JNB", city: "Johannesburg", country: "South Africa", name: "O.R. Tambo Intl" },
  { code: "MUM", city: "Mumbai", country: "India", name: "Chhatrapati Shivaji Intl" },
  { code: "DEL", city: "New Delhi", country: "India", name: "Indira Gandhi Intl" },
];

export function findAirport(query: string): Airport | undefined {
  const q = query.trim().toUpperCase();
  return popularAirports.find(
    (a) =>
      a.code === q ||
      a.city.toUpperCase() === q ||
      a.name.toUpperCase().includes(q)
  );
}
