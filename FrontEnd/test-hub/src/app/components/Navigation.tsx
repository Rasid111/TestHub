"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();
  return (
    <nav>
      <ul className="flex gap-4 justify-between items-center text-lg">
        <li className={`text-${pathname === "/" ? "blue-500" : "gray-500"}`}>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link className={`text-${pathname === "/universities" ? "blue-500" : "gray-500"}`} href="/universities">Universities</Link>
        </li>
        <li>
          <Link className={`text-${pathname === "/tests" ? "blue-500" : "gray-500"}`} href="/tests">Tests</Link>
        </li>
        <li>
          <Link className={`text-${pathname === "/subjects" ? "blue-500" : "gray-500"}`} href="/subjects">Subjects</Link>
        </li>
        <li>
          <Link className={`text-${pathname === "/upload" ? "blue-500" : "gray-500"}`} href="/upload">Upload</Link>
        </li>
      </ul>
    </nav>
  );
}
