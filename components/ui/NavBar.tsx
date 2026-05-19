"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { use } from "react";
import { cn } from "@/lib/utils";
import {
  ClerkProvider,
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/nextjs";
const navItems = [
  { lable: "Library", href: "/" },
  { lable: "Add New", href: "/books/new" },
];
const NavBar = () => {
  const pathname = usePathname();
  const {user} = useUser();
  return (
    <header className="w-full fixed z-50 bg('--bg-primary')">
      <div className="wrapper navbar-height py-4 flex items-center justify-between">
        <Link href="/" className="flex gap-0.5 items-center">
          <Image src="/assets/logo.png" alt="logo" width={42} height={26} />
          <span className="logo-text">BookChat</span>
        </Link>
        <nav className="w-fit flex gap-7.5 items-center">
          {navItems.map(({lable,href}) => {
            const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
            return (
              <Link
                key={lable}
                href={href}
                className={cn(
                  'nav-link-base',
                  isActive ? 'nav-link-active' : 'text-black hover:opacity-70'
                )}
              >
                {lable}
              </Link>
            );
          })}
           <Show when="signed-out">
        <SignInButton className="text-black hover:opacity-70 cursor-pointer" />
      </Show>

      <Show when="signed-in">
        <UserButton />
        {user?.firstName && (
          <Link href="/subscriptions" className="nav-user-name">
            {user.firstName}
          </Link>
        )}
      </Show>
      
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
