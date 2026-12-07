"use client";

import GoogleBtn from "@/components/GoogleBtn";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";

const SignInBtn = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button
          className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#173b32] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#245345] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#477b64] focus-visible:ring-offset-2"
          type="button"
        >
          Sign in
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-sm rounded-2xl border-[#e4e9e4] bg-white p-7 shadow-2xl">
        <DialogHeader className="items-center text-center">
          <span className="mb-2 grid h-12 w-12 place-items-center rounded-2xl bg-[#edf4ee] text-[#397456]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 20a6 6 0 0 0-12 0" />
              <circle cx="9" cy="10" r="4" />
              <path d="M19 8v6" />
              <path d="M22 11h-6" />
            </svg>
          </span>
          <DialogTitle className="text-2xl tracking-tight text-[#23332a]">
            Welcome back
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm leading-6 text-[#748078]">
            Sign in to manage your products and feedback.
          </DialogDescription>
        </DialogHeader>
        <div className="pt-2">
          <GoogleBtn />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SignInBtn;
