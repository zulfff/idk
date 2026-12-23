"use client";

import { useEffect, useRef, useState } from "react";
import { contact } from "@/data";
import { Icon } from "./icons";

export default function Copy() {
  const [feedback, setFeedback] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setFeedback("Copied");
    } catch {
      const mail = document.querySelector(".email");
      if (mail) window.getSelection()?.selectAllChildren(mail);
      setFeedback("Select and copy the address");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFeedback(""), 2300);
  }
  return <button type="button" className="copy" aria-label="Copy email address" onClick={copy}>
    <Icon name={feedback === "Copied" ? "check" : "copy"} size={19}/>
    <span role="status">{feedback}</span>
  </button>;
}
