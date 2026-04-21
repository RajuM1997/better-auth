"use server";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { auth } from "@/lib/auth";
import { cookies } from "next/headers";

export const login = async (_currentState: any, formData: any) => {
  try {
    const payload = {
      email: formData.get("email"),
      password: formData.get("password"),
    };
    const response = await auth.api.signInEmail({
      body: {
        email: payload.email,
        password: payload.password,
      },
      asResponse: true,
    });
    const setCookie = response.headers.get("set-cookie");
    console.log({ setCookie });

    const result = await response.json();

    if (setCookie) {
      (await cookies()).set({
        name: "session", // Better Auth অনুযায়ী নাম adjust করো
        value: setCookie,
        httpOnly: true,
        path: "/",
      });
    }
    console.log(result);

    return { success: true, response: result };
  } catch (error) {
    console.error(error);
  }
};
