"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LoaderCircle } from "lucide-react";
import { Logo } from "@/components/ui";
import { auth } from "@/lib/auth";
export default function Splash() {
  const router = useRouter();
  useEffect(() => { const t = setTimeout(() => router.replace(auth.current() ? "/home" : "/welcome"), 1800); return () => clearTimeout(t); }, [router]);
  return <main className="screen justify-center text-center"><Logo size={260} /><div><h1 className="text-xl font-bold">Entepreneurs Quotient</h1><p>Connect, learn and grow.</p></div><LoaderCircle className="mt-8 animate-spin" aria-label="Loading" /></main>;
}
