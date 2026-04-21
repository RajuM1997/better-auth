/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
// import { login } from "@/services/auth/auth.login";
// import { useActionState, useEffect } from "react";

const LoginForm = () => {
  //   const [state, formAction, isPending] = useActionState(login, null);
  //   useEffect(() => {
  //     console.log(state?.success);
  //   }, [state]);
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const form = e.target;

    const email = form.email.value;
    const password = form.password.value;
    const { data } = await authClient.signIn.email(
      {
        email,
        password,
        rememberMe: false,
      },
      {},
    );
    console.log("data:", data);
  };
  return (
    <div className="max-w-6xl mx-auto">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col py-5">
          <label htmlFor="email">Email</label>
          <input name="email" className="border w-fit" type="email" />
        </div>
        <div className="flex flex-col">
          <label htmlFor="password">Password</label>
          <input name="password" className="border w-fit" type="text" />
        </div>
        <div className="pt-5">
          <Button>Sign-in</Button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
