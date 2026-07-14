export type CreditCard = {
  id: string;
  name: string;
  issuer: string;
  annualFee: number;
  welcomeBonus: string;
  rewards: string[];
  keyBenefits: string[];
  affiliateLink: string;
  rating: number;
  image?: string;
  bestFor: string;
};

export const creditCards: CreditCard[] = [
  {
    id: "cc1",
    name: "Chase Sapphire Preferred",
    issuer: "Chase",
    annualFee: 95,
    welcomeBonus: "60,000 Ultimate Rewards points after $4,000 in 3 months",
    rewards: [
      "5x on travel purchased through Chase Travel",
      "3x on dining, select streaming, and online groceries",
      "2x on all other travel",
      "1x on everything else",
    ],
    keyBenefits: [
      "$50 annual hotel credit through Chase Travel",
      "25% more value when redeeming through Chase Travel",
      "Primary rental car insurance",
      "Trip cancellation/interruption insurance",
    ],
    affiliateLink: "https://creditcards.chase.com/rewards-credit-cards/sapphire/preferred",
    rating: 4.8,
    image: "https://placehold.co/400x250/1e293b/FFFFFF?text=Credit+Card",
    bestFor: "Beginners & flexible rewards",
  },
  {
    id: "cc2",
    name: "American Express Gold Card",
    issuer: "American Express",
    annualFee: 325,
    welcomeBonus: "75,000 Membership Rewards points after $6,000 in 6 months",
    rewards: [
      "4x at restaurants worldwide",
      "4x at U.S. supermarkets (up to $25,000/year)",
      "3x on flights booked directly with airlines",
      "1x on everything else",
    ],
    keyBenefits: [
      "$120 annual dining credit",
      "$120 annual Uber Cash",
      "No foreign transaction fees",
      "Transfer points to 20+ airline and hotel partners",
    ],
    affiliateLink: "https://www.americanexpress.com/us/credit-cards/card/gold-card/",
    rating: 4.7,
    image: "https://placehold.co/400x250/1e293b/FFFFFF?text=Credit+Card",
    bestFor: "Foodies & grocery spenders",
  },
  {
    id: "cc3",
    name: "Capital One Venture X",
    issuer: "Capital One",
    annualFee: 395,
    welcomeBonus: "75,000 miles after $4,000 in 3 months",
    rewards: [
      "10x on hotels and rental cars booked via Capital One Travel",
      "5x on flights booked via Capital One Travel",
      "2x on all other purchases",
    ],
    keyBenefits: [
      "$300 annual travel credit",
      "10,000 bonus miles every account anniversary",
      "Unlimited Priority Pass lounge access",
      "Global Entry/TSA PreCheck credit",
    ],
    affiliateLink: "https://www.capitalone.com/credit-cards/venture-x/",
    rating: 4.9,
    image: "https://placehold.co/400x250/1e293b/FFFFFF?text=Credit+Card",
    bestFor: "Premium travelers",
  },
  {
    id: "cc4",
    name: "Citi Premier",
    issuer: "Citi",
    annualFee: 95,
    welcomeBonus: "60,000 ThankYou points after $4,000 in 3 months",
    rewards: [
      "3x at restaurants",
      "3x at supermarkets",
      "3x at gas stations",
      "3x on air travel and hotels",
      "1x on everything else",
    ],
    keyBenefits: [
      "$100 annual hotel savings benefit",
      "No foreign transaction fees",
      "Transfer points to 15+ airline partners",
      "Strong everyday earning categories",
    ],
    affiliateLink: "https://www.citi.com/credit-cards/citi-premier-credit-card",
    rating: 4.5,
    image: "https://placehold.co/400x250/1e293b/FFFFFF?text=Credit+Card",
    bestFor: "Everyday spenders",
  },
  {
    id: "cc5",
    name: "Delta SkyMiles Gold American Express Card",
    issuer: "American Express",
    annualFee: 0,
    welcomeBonus: "70,000 bonus miles after $2,000 in 6 months",
    rewards: [
      "2x on Delta purchases",
      "2x at restaurants worldwide",
      "2x at U.S. supermarkets",
      "1x on everything else",
    ],
    keyBenefits: [
      "First checked bag free",
      "Priority boarding",
      "$100 Delta flight credit after eligible purchases",
      "No foreign transaction fees",
    ],
    affiliateLink: "https://www.americanexpress.com/us/credit-cards/card/delta-skymiles-gold-american-express-card/",
    rating: 4.3,
    image: "https://placehold.co/400x250/1e293b/FFFFFF?text=Credit+Card",
    bestFor: "Delta loyalists",
  },
];

export function getTopCreditCards(limit = 4): CreditCard[] {
  return creditCards.slice(0, limit);
}

export function getCreditCardsByIssuer(issuer: string): CreditCard[] {
  if (!issuer || issuer === "all") return creditCards;
  return creditCards.filter((c) => c.issuer.toLowerCase() === issuer.toLowerCase());
}
