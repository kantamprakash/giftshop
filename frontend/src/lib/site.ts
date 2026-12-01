/**
 * Brand settings – change these in one place.
 * Brand name is provisional and can be changed here.
 */
export const site = {
  name: "Welcome Gifts",
  tagline: "Customised corporate gifts & employee welcome kits, made in Chennai",
  description:
    "Chennai-based corporate gifting partner: employee welcome kits, branded office gifts, client hampers and festive gifts with your logo and employee names.",
  phoneDisplay: "+91 79951 95661",
  phone: "+917995195661",
  whatsapp: "917995195661", // country code + number, no "+" or spaces
  email: "", // add a real address (e.g. hello@yourdomain) to show it on the site
  city: "Chennai",
  founder: { name: "K. Harathi", title: "Founder, CEO & Managing Director" },
  areasServed: ["OMR", "Sholinganallur", "Perungudi", "Taramani", "Guindy", "Ambattur", "T. Nagar", "Anna Nagar"],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export function whatsappLink(text = `Hi ${site.name}, I'd like to know more about corporate gifts.`) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
