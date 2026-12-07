"use client";

import GoogleBtn from "@/components/GoogleBtn";
import {
  Dialog,
  DialogContent,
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
          className="group/icon flex flex-col items-center justify-center rounded-md border border-teal-300 bg-emerald-500 bg-gradient-to-t p-3 text-xl shadow-lg shadow-green-300 transition-all hover:from-teal-400 hover:to-emerald-300 hover:shadow-xl hover:shadow-teal-400"
          type="button"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            className="lucide lucide-circle-user-round stroke-white transition-all group-hover/icon:scale-125 group-hover/icon:stroke-teal-600"
          >
            <title>Sign In</title>
            <path d="M18 20a6 6 0 0 0-12 0" />
            <circle cx="12" cy="10" r="4" />
            <circle cx="12" cy="12" r="10" />
          </svg>
          <span className="font-mono font-[600] text-white transition-all group-hover/icon:text-teal-600">
            Sign In
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="bg-slate-400" aria-describedby="info">
        <DialogTitle>
          <span
            id="info"
            className="bg-gradient-to-tr from-cyan-300 via-emerald-300 to-amber-300 bg-clip-text text-3xl text-transparent"
          >
            Welcome
          </span>
        </DialogTitle>
        <DialogHeader>
          <div className="flex min-w-full flex-col items-center justify-center">
            <span className="bg-gradient-to-br from-blue-200 via-sky-300 to-cyan-200 bg-clip-text text-xl font-semibold text-transparent">
              Sign in with Google
            </span>
          </div>
        </DialogHeader>
        <GoogleBtn />
      </DialogContent>
    </Dialog>
  );
};

export default SignInBtn;
