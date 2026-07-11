import LoginPageComponent from "./LoginPageComponent";
import { createClient } from '@supabase/supabase-js'

export default async function Login(){
    const supabase = await createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL        !,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
      );
    
      const {data: {user}} = await supabase.auth.getUser();
      console.log("User:", user);
    return (
        <LoginPageComponent/>
    )
}