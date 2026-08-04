"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";
import { updatePassword } from "@/actions/auth/auth";

const UpdatePasswordForm = () => {
  const [isLoading, setisLoading] = useState<boolean>(false);
  const router = useRouter();

  // ============ Form ============
  const formSchema = z
    .object({
      password: z.string().min(6, {
        message: "La contraseña debe tener al menos 6 caracteres",
      }),
      confirmPassword: z.string().min(6, {
        message: "La contraseña debe tener al menos 6 caracteres",
      }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Las contraseñas no coinciden",
      path: ["confirmPassword"],
    });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const { handleSubmit, control } = form;

  // ============ Update Password ===========
  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setisLoading(true);

    try {
      const res = await updatePassword({ password: data.password });

      if (res.success) {
        toast.success("Contraseña actualizada correctamente", {
          duration: 4000,
          icon: "✨",
        });
        form.reset();
        router.push("/profile");
      } else {
        toast.error(res.message, {
          duration: 4000,
          icon: "❌",
        });
      }
    } catch (error) {
      const err = error as Error;
      toast.error(err.message || "Error al actualizar la contraseña", {
        duration: 4000,
      });
    } finally {
      setisLoading(false);
    }
  };

  return (
    <div>
      <div className="w-full backdrop-blur-xl rounded-4xl pb-4">
        <div className="text-center">
          <h1 className="lg:text-5xl md:text-4xl text-3xl font-semibold text-center my-4">
            Actualizar Contraseña
          </h1>

          <p className="text-sm text-muted-foreground mb-8">
            Ingresa tu nueva contraseña y confírmala
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="mx-4">
            <div className="grid gap-2">
              {/* ========== Password ========= */}
              <FormField
                control={control}
                name="password"
                render={({ field }) => (
                  <FormItem className="mb-3">
                    <FormLabel>Nueva Contraseña</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        id="password"
                        placeholder="*****"
                        type="password"
                        maxLength={50}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* ========== Confirm Password ========= */}
              <FormField
                control={control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem className="mb-3">
                    <FormLabel>Confirmar Contraseña</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        id="confirmPassword"
                        placeholder="*****"
                        type="password"
                        maxLength={50}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* ========== Submit ========= */}
              <Button className="mt-6" type="submit" disabled={isLoading}>
                {isLoading && (
                  <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                )}
                Actualizar Contraseña
              </Button>

              {/* ========== Cancelar ========= */}
              <Button
                className="mt-3"
                type="button"
                variant={"outline"}
                onClick={() => router.push("/")}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default UpdatePasswordForm;
