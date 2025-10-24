import type { BaseReponse } from "@/types/response";
import type { LoginResponse } from "./auth.type";
import { globalInstance } from "@/lib/axios";
import type { LoginValues } from "@/schemas/login.schema";

export const login = async (
  data: LoginValues
): Promise<BaseReponse<LoginResponse>> =>
  globalInstance.post("/auth/login", data);
