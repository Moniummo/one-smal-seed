"use client";

import { usePathname } from "next/navigation";
import site from "./site.module.css";
import styles from "./motion.module.css";

export default function SitePageTransition({ children }) {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/community") return children;
  return (
    <div className={site.shell}>
      <div key={pathname} className={styles.pageTransition}>{children}</div>
    </div>
  );
}
