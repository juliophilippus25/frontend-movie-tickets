import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import secureLocalStorage from "react-secure-storage";
import { SESSION_KEY } from "@/lib/utils";
import {
  login,
  loginSchema,
  type LoginValues,
} from "@/services/auth/auth.service";

export function useLogin() {
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      role: "admin",
    },
  });

  const { isPending, mutateAsync } = useMutation({
    mutationFn: (data: LoginValues) => login(data),
  });

  const navigate = useNavigate();

  const onSubmit = async (data: LoginValues) => {
    try {
      const response = await mutateAsync(data);
      secureLocalStorage.setItem(SESSION_KEY, response.data);
      navigate("/admin");
    } catch (error) {
      console.log(error);
    }
  };

  return { form, onSubmit, isPending };
}
