"use server";

import { createClient } from "@/lib/supabase/server";

export async function login(formData: { email: string; password: string }) {
  const supabase = await createClient();

  const { error, data } = await supabase.auth.signInWithPassword(formData);

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    message: "inicio de sesion exitoso",
    data,
  };
}

export async function signup(formData: {
  name: string;
  email: string;
  password: string;
}) {
  const supabase = await createClient();

  const { error, data } = await supabase.auth.signUp({
    email: formData.email,
    password: formData.password,
    options: {
      data: {
        name: formData.name,
      },
    },
  });

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    message: "registro exitoso",
    data,
  };
}

export async function sendRecoveryEmail(formData: { email: string }) {
  const supabase = await createClient();

  const { error, data } = await supabase.auth.resetPasswordForEmail(
    formData.email,
  );

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    message: "correo de recuperacion enviado correctamente",
    data,
  };
}

export async function updatePassword(formData: { password: string }) {
  const supabase = await createClient();

  const { error, data } = await supabase.auth.updateUser({
    password: formData.password,
  });

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    message: "contraseña actualizada correctamente",
    data,
  };
}
