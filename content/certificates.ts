export type Certificate = {
  title: string;
  issuer: string;
  year: string;
  verifyUrl: string;
  image: string; // in public/, for example "/certificates/name.webp"
};

// Newest first. The section stays hidden while this list is empty.
export const certificates: Certificate[] = [
  // {
  //   title: "Certificate title",
  //   issuer: "Who issued it",
  //   year: "2026",
  //   verifyUrl: "https://example.com/verify/your-id",
  //   image: "/certificates/certificate-title.webp",
  // },
];
