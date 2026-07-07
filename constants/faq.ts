export type FaqEntry = {
  question: string;
  answer: string;
  category: string;
};

export const faqCategories = [
  "General",
  "Products",
  "Showroom Visit",
  "Delivery",
  "Pricing",
] as const;

export const faqs: FaqEntry[] = [
  {
    question: "Do you provide free samples before purchase?",
    answer:
      "Yes, we provide samples for most tile, granite and marble collections so you can compare finishes before deciding.",
    category: "Products",
  },
  {
    question: "Can I get a customised quotation for my project?",
    answer:
      "Absolutely. Share your requirement through our Request Quote page or WhatsApp and our team will prepare a tailored quotation.",
    category: "Pricing",
  },
  {
    question: "Do you deliver outside Anand?",
    answer:
      "We regularly serve Nadiad, Kheda, Ahmedabad and Vadodara, and can arrange delivery to nearby regions on request.",
    category: "Delivery",
  },
  {
    question: "Do you offer installation guidance?",
    answer:
      "Our team can recommend trusted installation partners and provide guidance on handling and laying each material correctly.",
    category: "Products",
  },
  {
    question: "Do I need an appointment to visit the showroom?",
    answer:
      "Walk-ins are always welcome. For a dedicated consultation with our design team, we recommend calling ahead to book a slot.",
    category: "Showroom Visit",
  },
  {
    question: "What are your showroom timings?",
    answer:
      "We're open Monday to Saturday from 9:30 AM to 8:00 PM, and Sunday from 10:00 AM to 2:00 PM.",
    category: "Showroom Visit",
  },
  {
    question: "How long does delivery usually take?",
    answer:
      "Most in-stock items are delivered within 3-5 working days. Custom or large-quantity orders may take slightly longer, which we'll confirm at the time of quotation.",
    category: "Delivery",
  },
  {
    question: "Do you offer bulk pricing for contractors and builders?",
    answer:
      "Yes, we offer volume-based pricing for contractors, builders and developers. Share your project scope with our sales team for a custom rate.",
    category: "Pricing",
  },
  {
    question: "What brands or collections do your products belong to?",
    answer:
      "All products are curated and sold under the Om Traders Collection, ensuring consistent quality standards across every category.",
    category: "General",
  },
  {
    question: "Can I track the status of my enquiry?",
    answer:
      "Once you submit an enquiry, our sales team contacts you directly by phone or WhatsApp — usually within one business day.",
    category: "General",
  },
];
