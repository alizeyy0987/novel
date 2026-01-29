// supabase.js
import { createClient } from "https://esm.sh/@supabase/supabase-js";

const SUPABASE_URL = "https://ywvnuahtnrmcuopezyvs.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Bq3_QTDO3AG0oueM1Vl0kw_O_RjO2OC";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);