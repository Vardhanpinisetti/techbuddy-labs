import { z } from "zod";
const seconds = z.coerce.number().int().min(1).max(86400);
const schema = z
  .object({
    NODE_ENV: z.enum(["development", "production", "test"]),
    PORT: z.coerce.number().int().min(1).max(65535),
    APP_ORIGIN: z.url(),
    DATABASE_PATH: z.string().trim().min(1),
    SESSION_SECRET: z
      .string()
      .regex(/^[a-f0-9]{96}$/)
      .refine((s) => new Set(s).size >= 10),
    IDLE_SECONDS: seconds,
    ABSOLUTE_SECONDS: seconds,
    TLS_KEY: z.string().optional(),
    TLS_CERT: z.string().optional(),
  })
  .refine((c) => {
    const url = new URL(c.APP_ORIGIN);
    return (
      c.APP_ORIGIN === url.origin &&
      c.IDLE_SECONDS <= c.ABSOLUTE_SECONDS &&
      (c.NODE_ENV === "production"
        ? url.protocol === "https:" &&
          Number(url.port || 443) === c.PORT &&
          !!c.TLS_KEY &&
          !!c.TLS_CERT
        : url.protocol === "http:" && url.hostname === "127.0.0.1")
    );
  });
export function config(env: NodeJS.ProcessEnv = process.env) {
  const parsed = schema.safeParse(env);
  if (!parsed.success)
    throw new Error("Invalid server configuration. See docs/SECURITY.md.");
  return parsed.data;
}
export type Config = ReturnType<typeof config>;
