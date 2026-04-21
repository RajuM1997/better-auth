"use client";

import { Button } from "@/components/ui/button";
import { createUser } from "@/services/auth/signUp";
import { useActionState, useEffect } from "react";

const RegisterForm = () => {
  const [state, formAction, isPending] = useActionState(createUser, null);
  useEffect(() => {
    console.log(state?.success);
  }, [state]);

  return (
    <div className="max-w-6xl mx-auto">
      <form action={formAction}>
        <div className="flex flex-col">
          <label htmlFor="name">Name</label>
          <input name="name" className="border w-fit" type="text" />
        </div>
        <div className="flex flex-col py-5">
          <label htmlFor="email">Email</label>
          <input name="email" className="border w-fit" type="email" />
        </div>
        <div className="flex flex-col">
          <label htmlFor="password">Password</label>
          <input name="password" className="border w-fit" type="text" />
        </div>
        <div className="pt-5">
          {isPending ? <Button>Crating...</Button> : <Button>Signup</Button>}
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;
