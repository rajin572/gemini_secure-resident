import * as z from "zod";

export const uploadedFilesSchema = z.array(
  z.object({
    file: z.instanceof(File),
    preview: z.string(),
  })
);

export type UploadedFilesValue = z.infer<typeof uploadedFilesSchema>;
