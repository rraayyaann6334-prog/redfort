/**
 * Centralized official company contact configuration for REDFORT Wood Works LLC OPC.
 * Update details here to propagate across the Consultation section, Contact Details,
 * Location Map, and Corporate Footer.
 */
export const COMPANY_CONTACT = {
  legalName: "Redfort Wood Works LLC OPC",
  displayName: "REDFORT",
  tagline:
    "Traditional craftsmanship and contemporary architectural solutions for exceptional outdoor spaces.",
  postalAddress: {
    line1: "P.O. Box 108211",
    line2: "Abu Dhabi, United Arab Emirates",
  },
  /**
   * Provisional physical address kept strictly for client verification.
   * Do NOT publish or place a marker until confirmed.
   */
  provisionalPhysicalAddress: {
    confirmed: false,
    address: "Plot No. 42, Sector M37, Musaffah, Abu Dhabi, UAE",
  },
  officePhone: {
    display: "+971 2 555 1336",
    href: "tel:+97125551336",
  },
  mobilePhone: {
    display: "+971 50 847 0065",
    href: "tel:+971508470065",
  },
  email: {
    display: "harison@redfort.ae",
    href: "mailto:harison@redfort.ae",
  },
  whatsapp: {
    /** Set to true once the client confirms the mobile number accepts WhatsApp enquiries. */
    enabled: false,
    number: "971508470065",
    prefilledMessage:
      "Hello REDFORT, I would like to enquire about your services and discuss my upcoming project.",
    get url() {
      return `https://wa.me/${this.number}?text=${encodeURIComponent(this.prefilledMessage)}`;
    },
  },
  map: {
    /** Exact business listing embed (wide Abu Dhabi & Musaffah view, no driving route). */
    abuDhabiEmbedUrl:
      "https://www.google.com/maps?q=Red+Fort+General+Cont.+Co.LLC+Musaffah+M2+Abu+Dhabi+United+Arab+Emirates&z=11&output=embed",
    openInMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Red+Fort+General+Cont.+Co.LLC+Musaffah+M2+Abu+Dhabi+United+Arab+Emirates",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Red+Fort+General+Cont.+Co.LLC+Musaffah+M2+Abu+Dhabi+United+Arab+Emirates&travelmode=driving",
    plusCode: "9GF8+HJ Abu Dhabi, United Arab Emirates",
    listingLabel: "Red Fort General Cont. Co. LLC — Musaffah M2",
  },
} as const;

export const CONSULTATION_SERVICES = [
  "Traditional Works",
  "Pergolas",
  "Thatching",
  "Decking",
  "Cladding",
  "Fencing",
  "WPC Tubes",
  "Timber Structures",
  "Ceilings",
  "Outdoor Living",
  "Play Structures",
  "Bespoke Solutions",
  "SAYRUO Product Enquiry",
  "Other Enquiry",
] as const;
