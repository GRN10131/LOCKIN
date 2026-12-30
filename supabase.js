
// LOCKIN - Supabase connection

const SUPABASE_URL = "https://izqhcbmayajblgdxporp.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ocj1uoP2z9J93EIM7VMqUg_-oljAYja";

// Create the Supabase client
const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

// Make it available to the other LOCKIN files
window.lockinSupabase = supabaseClient;

// Test the database connection
async function testSupabaseConnection() {
    console.log("LOCKIN: Testing Supabase connection...");

    const { data, error } = await supabaseClient
        .from("members")
        .select("*")
        .limit(1);

    if (error) {
        console.error("LOCKIN: Connection test failed:", error);
        return;
    }

    console.log("LOCKIN: Supabase connection successful!");
    console.log("Members table is accessible.");
}

testSupabaseConnection();
