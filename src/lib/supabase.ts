import { createClient } from "@supabase/supabase-js";

// Public browser configuration for the approved WILSAGI Supabase project.
// A publishable key is designed to be exposed in client-side applications.
// Never replace it with a secret or service_role key.
const supabaseUrl = "https://mvwflakurihhakdrlteg.supabase.co";
const supabasePublishableKey = "sb_publishable_nGBEVnx4ZFHEe-ne3SzeOw_y3Lpt4nd";

export const supabase = createClient(supabaseUrl, supabasePublishableKey);
