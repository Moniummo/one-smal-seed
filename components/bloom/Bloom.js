"use client";

import { useEffect, useRef } from "react";
import { mountBloom, renderHome } from "./experience.js";

const initialPage = { __html: renderHome() };

export default function Bloom() {
  const content = useRef(null);
  useEffect(() => mountBloom(content.current), []);
  return (
    <div
      className="bloom-content"
      ref={content}
      tabIndex={-1}
      dangerouslySetInnerHTML={initialPage}
    />
  );
}
