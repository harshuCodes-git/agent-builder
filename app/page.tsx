"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";


export default function Home() {
  return (
    <div>
       <h2>Subscribe to me</h2>
       <Button asChild>
         <Link href="/sign-up">Sign up</Link>
       </Button>
       <UserButton/>
    </div>
  );
}
