"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav>
      <Link
        href="/"
        style={{ color: pathname === "/" ? "red" : "black" }}
      >
        Home
      </Link>{" | "}

      <Link
        href="/about"
        style={{ color: pathname === "/about" ? "red" : "black" }}
      >
        About
      </Link>{" | "}

      <Link
        href="/products"
        style={{ color: pathname === "/products" ? "red" : "black" }}
      >
        Products
      </Link>{" | "}

      <Link
        href="/contact"
        style={{ color: pathname === "/contact" ? "red" : "black" }}
      >
        Contact
      </Link>
    </nav>
  );
}