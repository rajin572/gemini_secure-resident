import * as z from "zod";
import { requiredText } from "./common";

export const electionNominationSchema = z.object({
  position_id: requiredText("Position"),
  manifesto_points: z
    .array(z.object({ value: requiredText("Manifesto point") }))
    .min(1, "Add at least one manifesto point"),
  bio: requiredText("Bio", 1500),
});

export type ElectionNominationFormValues = z.infer<
  typeof electionNominationSchema
>;
