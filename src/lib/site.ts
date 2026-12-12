// Single source of truth for business contact details used across the site.
// Numbers follow the 2026 Projects Portfolio brochure (contact page).

export const SITE = {
  name: "Khandelwal Distributors",
  tagline: "End to end HVAC solutions",
  /** Projects & VRV sales: main number. */
  phone: { display: "+91 98975 95000", tel: "+919897595000" },
  /** Projects & VRV sales: second line; the brochure's free-site-visit number. */
  phoneAlt: { display: "+91 70174 97935", tel: "+917017497935" },
  /** Service, AMC & repairs. */
  service: { display: "+91 97204 77377", tel: "+919720477377" },
  whatsapp: {
    display: "+91 90844 17884",
    number: "919084417884",
    url: "https://wa.me/919084417884?text=Hello, I need information about HVAC services",
  },
  email: "admin@khandelwaldistributors.com",
  offices: [
    {
      city: "Bareilly",
      address: "G-35, MCI Plaza, Mission Market, Civil Lines, Bareilly",
      postal: "Uttar Pradesh 243001",
      phone: { display: "+91 93358 88888", tel: "+919335888888" },
      maps: "https://share.google/Epfk8fnDSFxS64PX5",
    },
    {
      city: "Shahjahanpur",
      address: "Bahadurganj Road, Sadar Bazar, Shahjahanpur",
      postal: "Uttar Pradesh 242001",
      phone: { display: "+91 72690 00000", tel: "+917269000000" },
      maps: "https://share.google/n3iP5oPBQM4vdvXOv",
    },
  ],
  hours: "Mon–Sat 9:00 AM – 7:00 PM · Sun 10:00 AM – 5:00 PM",
  brochureUrl: "https://jjfwpspbwbytxbfljmcz.supabase.co/storage/v1/object/public/assets/Brochure.pdf",
  listings: {
    justdial: "https://www.justdial.com/Bareilly/Khandelwal-Distributors-Civil-Lines/9999PX581-X581-121206195818-R6C6_BZDET",
    indiamart: "https://www.indiamart.com/khandelwal-distributors-up",
  },
  social: {
    facebook: "https://www.facebook.com/khandelwaldistributor",
    instagram: "https://www.instagram.com/kd.bly",
    linkedin: "https://www.linkedin.com/company/khandelwal-distributors",
  },
} as const;

/** WhatsApp chat link with a pre-filled message. */
export const whatsappLink = (text: string) => `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;
