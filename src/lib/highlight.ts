// Simple keyword rules that point the reader to phrases worth checking.
const RISKY = /((?:(?:refundable|processing|registration|service)\s+)+fee|bKash|Nagad|OTP|PIN|NID|within \d+ (?:hours?|days?)|surcharge|penalty|ফি|বিকাশ|নগদ|ওটিপি|জরিমানা)/gi;

export function splitRisky(text: string) {
  return text.split(RISKY).map((part, i) => ({ part, risky: i % 2 === 1 }));
}
