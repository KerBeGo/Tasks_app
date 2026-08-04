import { createClient } from "@/lib/supabase/server";

export const getUser = async () => {
  try {
    const supabase = await createClient();
    const {
      data: { user: session },
    } = await supabase.auth.getUser();

    if (!session) {
      console.error("Error al obtener session");
      return null;
    }

    const userId = session.id;
    const { data: userData, error: userError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (userError) {
      console.error("Error al obtener datos del usuario", userError.message);
      return null;
    }

    return userData;
  } catch (error) {
    console.log(error);
    return null;
  }
};
