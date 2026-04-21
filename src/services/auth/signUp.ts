"use server";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@/lib/auth";

export interface IUser {
  name: string;
  email: string;
  password: string;
}
export const createUser = async (_currentState: any, formData: any) => {
  try {
    const payload: IUser = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    };
    console.log(payload);

    const response = await auth.api.signUpEmail({
      body: {
        email: payload.email,
        password: payload.password,
        name: payload.name,
      },
      asResponse: true,
    });
    const res = await response.json();
    console.log(res);

    return { success: true, response: res };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: error,
    };
  }
};
