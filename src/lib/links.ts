import { z } from "zod";

/** Validates that an external link is a well-formed absolute https URL. */
export const httpsUrlSchema = z.url().refine((value) => value.startsWith("https://"), {
  message: "Must be an https URL",
});

const linksSchema = z.object({
  waitlist: httpsUrlSchema,
  privacy: httpsUrlSchema,
  terms: httpsUrlSchema,
  film: httpsUrlSchema,
});

export type Links = z.infer<typeof linksSchema>;

/** External destinations used across the page, validated at module load. */
export const LINKS: Links = linksSchema.parse({
  waitlist: "https://forms.gle/w6vsefC2Vne2vucJA",
  privacy: "https://policies.google.com/privacy?hl=en",
  terms: "https://policies.google.com/terms?hl=en",
  film: "https://www.youtube.com/embed/QEJhjQSdG-M",
});
