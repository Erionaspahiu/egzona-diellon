import { loadConfig } from "../_egzona_wedding_shared/config.ts";
import { smtpSender } from "../_egzona_wedding_shared/email.ts";
import { supabaseStore } from "../_egzona_wedding_shared/store.ts";
import { createSubmitHandler } from "./handler.ts";

const config = loadConfig();
if (config.allowedOrigins.size === 0) {
  console.warn("[submit-egzona-wedding-rsvp] EGZONA_WEDDING_ALLOWED_ORIGINS is empty: every browser request is refused");
}
console.log(`[submit-egzona-wedding-rsvp] EGZONA_WEDDING_EMAIL_ENABLED=${config.emailEnabled}`);

Deno.serve(createSubmitHandler({ config, store: supabaseStore(), sendEmail: smtpSender() }));
