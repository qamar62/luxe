export const site = {
  brand: "Luxe By Rahmah",
  tagline: "Pakistani Stitched Suits for Women",
  whatsapp: "923089495944",
  whatsappDisplay: "+92 308 9495944",
  email: "lukesbyrehmah@gmail.com",
  whatsappMessage:
    "Hi Luxe By Rahmah! I'd love to know more about your stitched suits.",
};

export const whatsappLink = (text = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
