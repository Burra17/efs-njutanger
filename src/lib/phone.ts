// Turns a displayed phone number into a tel: link: drops a "(0)" trunk prefix,
// keeps a leading "+" and the digits.
export function telHref(phone: string): string {
  const withoutTrunk = phone.replace(/\(0\)/g, "");
  const plus = withoutTrunk.trim().startsWith("+") ? "+" : "";
  return `tel:${plus}${withoutTrunk.replace(/\D/g, "")}`;
}
