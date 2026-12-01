// Contact Us page (/contact-us). Linked from the main menu and the site footer.
// The form posts to /api/demo-request as a general enquiry (kind: 'contact'), so it is
// emailed to the same inbox as demo requests (enquiry@vritti.co.in).
// Still needed from OM: head office street address and a phone number.

export const contact = {
  eyebrow: 'Contact Us',
  title: "Let's connect",
  text: 'Have a question about our software, media or marketing services, or want to work with us? Write to us and our team will get back to you.',
  email: 'enquiry@vritti.co.in',
  hq: { city: 'Pune', region: 'Maharashtra, India' },
  formTitle: 'Send us a message',
  formText: 'Fill in your details and tell us how we can help.',
  topics: [
    'General enquiry',
    'Ekatm ERP & software',
    'IT services',
    'Media & advertising',
    'Rural marketing',
    'Partnerships',
    'Careers',
  ],
  messagePlaceholder: 'Tell us a little about your business and how we can help.',
};
