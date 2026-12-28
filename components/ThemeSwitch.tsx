"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

function apply(dark:boolean) {
  document.documentElement.classList.toggle("dark",dark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content",dark?"#101321":"#ffffff");
}

export default function ThemeSwitch(){
  useEffect(()=>{
    const system=window.matchMedia("(prefers-color-scheme: dark)");
    const sync=()=>{
      let saved=null;
      try { saved=localStorage.getItem("crt-theme"); } catch {}
      apply(saved==="dark" || (!saved && system.matches));
    };
    const storage=(e:StorageEvent)=>{if(e.key==="crt-theme"||!e.key)sync()};
    sync();
    system.addEventListener("change",sync);
    window.addEventListener("storage",storage);
    return ()=>{
      system.removeEventListener("change",sync);
      window.removeEventListener("storage",storage);
    };
  },[]);
  function toggle(){
    const dark=!document.documentElement.classList.contains("dark");
    apply(dark);
    try { localStorage.setItem("crt-theme",dark?"dark":"light"); } catch {}
  }
  return <button type="button" onClick={toggle} className="crt-theme-switch">
    <span className="dark:hidden" title="Switch to dark mode"><Moon size={19} aria-hidden/><span className="sr-only">Switch to dark mode</span></span>
    <span className="hidden dark:block" title="Switch to light mode"><Sun size={20} aria-hidden/><span className="sr-only">Switch to light mode</span></span>
  </button>;
}
