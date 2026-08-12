import { createClient } from "@supabase/supabase-js";

// const supabaseUrl = "https://sluiflrxtdfvgvwvyjte.supabase.co";
// const supabaseAnonKey = "sb_publishable_PocIOkUTieDjno6mchLaIw_CtIoY5om";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if(!supabaseUrl || !supabaseAnonKey){
    throw new Error("Erro carregar env")
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey,{
    auth:{
        persistSession: false,
    },
});