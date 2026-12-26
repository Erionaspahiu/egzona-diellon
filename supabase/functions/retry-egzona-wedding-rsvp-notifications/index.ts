import { loadConfig } from "../_egzona_wedding_shared/config.ts";
import { smtpSender } from "../_egzona_wedding_shared/email.ts";
import { supabaseStore } from "../_egzona_wedding_shared/store.ts";
import { createRetryHandler } from "./handler.ts";

Deno.serve(createRetryHandler({ config: loadConfig(), store: supabaseStore(), sendEmail: smtpSender() }));
