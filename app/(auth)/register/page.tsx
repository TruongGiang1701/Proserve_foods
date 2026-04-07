"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { setAuthUser } from "@/lib/auth/client";
import { ensureDemoCart } from "@/lib/cart/client";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthUser({
      name: fullName || "ProServe User",
      email: email || "user@proservefoods.com",
      company: company || "ProServe Partner",
    });
    ensureDemoCart();
    router.push("/#sustainability-products");
  };

  return (
    <main className="min-h-screen bg-[#eef2f7] py-6 md:py-10">
      <div className="container-custom">
        <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-[28px] border border-black/5 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.14)] lg:grid-cols-12">
          <aside className="relative min-h-[260px] lg:col-span-5 lg:min-h-[680px]">
            <Image
              src="/images/hero/reigster.jpg"
              alt="Auth visual"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#1f2937]/70 via-[#1f2937]/50 to-[#75a944]/40" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-white/80">
                ProServe Foods
              </p>
              <h2 className="mt-2 text-2xl font-extrabold leading-tight md:text-3xl">
                Build your account.
              </h2>
              <p className="mt-2 max-w-[34ch] text-sm text-white/85">
                Create your profile to start sourcing with confidence.
              </p>
            </div>
          </aside>

          <section className="lg:col-span-7">
            <div className="mx-auto flex h-full w-full max-w-[620px] flex-col justify-center p-6 md:p-10">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#75a944]">
                Register
              </p>
              <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
                Create your account
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Fill any text to continue (demo mode).
              </p>

              <form className="mt-8 grid gap-4" onSubmit={onSubmit}>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="grid gap-1.5">
                    <span className="text-xs font-extrabold text-gray-700">
                      Full name
                    </span>
                    <input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="h-12 rounded-xl border border-black/10 bg-white px-3.5 text-sm text-gray-900 outline-none transition focus:border-[#75a944] focus:ring-2 focus:ring-[#75a944]/20"
                      placeholder="Your name"
                    />
                  </label>

                  <label className="grid gap-1.5">
                    <span className="text-xs font-extrabold text-gray-700">
                      Company
                    </span>
                    <input
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="h-12 rounded-xl border border-black/10 bg-white px-3.5 text-sm text-gray-900 outline-none transition focus:border-[#75a944] focus:ring-2 focus:ring-[#75a944]/20"
                      placeholder="Company name"
                    />
                  </label>
                </div>

                <label className="grid gap-1.5">
                  <span className="text-xs font-extrabold text-gray-700">
                    Work email
                  </span>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 rounded-xl border border-black/10 bg-white px-3.5 text-sm text-gray-900 outline-none transition focus:border-[#75a944] focus:ring-2 focus:ring-[#75a944]/20"
                    placeholder="name@company.com"
                  />
                </label>

                <button
                  type="submit"
                  className="mt-1 inline-flex h-12 items-center justify-center rounded-xl bg-[#79ad45] text-sm font-extrabold text-white transition hover:bg-[#6b9c3d]"
                >
                  Create account
                </button>
              </form>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 text-sm">
                <Link
                  href="/signin"
                  className="font-extrabold text-[#2f6c16] hover:underline"
                >
                  Already have an account?
                </Link>
                <Link href="/" className="font-bold text-gray-500 hover:underline">
                  Back to home
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

