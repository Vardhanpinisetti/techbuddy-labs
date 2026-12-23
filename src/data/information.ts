export const information = [
  [
    "Help Center",
    "/help",
    /^(help|support|faq|faqs|help center|help centre)$|\b(faqs?|help center|help centre)\b/,
  ],
  ["Privacy Policy", "/privacy-policy", /\b(privacy|personal data)\b/],
  ["Terms of Service", "/terms-of-service", /\bterms\b/],
  [
    "Cookie Policy",
    "/cookie-policy",
    /\b(cookies?|browser storage|local storage)\b/,
  ],
  ["Disclaimer", "/disclaimer", /\b(disclaimer|limitations)\b/],
  [
    "Accessibility Statement",
    "/accessibility",
    /\b(accessibility|accessible navigation|reduce motion|pause motion)\b/,
  ],
  [
    "Security Policy",
    "/security",
    /\b(security policy|security|responsible disclosure|vulnerability)\b/,
  ],
] as const;

export type InfoPath = (typeof information)[number][1];
