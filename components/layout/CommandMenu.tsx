"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "cmdk";
import {
  Home,
  Layers,
  User,
  BookOpen,
  FileDown,
  Copy,
  Terminal,
  Sparkles,
  Check,
  Sun,
  Moon,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/ui/Icons";
import { useCommandMenu } from "./CommandMenuContext";
import { useTheme } from "./ThemeContext";

export default function CommandMenu() {
  const { isOpen, setIsOpen, closeMenu } = useCommandMenu();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleNavigate = (path: string) => {
    closeMenu();
    router.push(path);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("ashmita.goyal@example.com");
    setCopiedEmail(true);
    setTimeout(() => {
      setCopiedEmail(false);
      closeMenu();
    }, 1200);
  };

  return (
    <CommandDialog
      open={isOpen}
      onOpenChange={setIsOpen}
      overlayClassName="fixed inset-0 z-50 bg-[#120E0D]/85 backdrop-blur-md transition-all duration-200"
      contentClassName="fixed left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-xl rounded-xl border border-[hsla(340,20%,80%,0.15)] bg-[#1E1716]/98 p-0 shadow-2xl backdrop-blur-xl focus:outline-none"
    >
      <div className="flex items-center border-b border-[hsla(340,20%,80%,0.1)] px-4 py-3">
        <Terminal className="mr-2 h-4 w-4 text-[#C98CA2] opacity-90" />
        <CommandInput
          placeholder="Type a command, project name, or action..."
          className="flex h-8 w-full bg-transparent text-sm text-[#FDFBF7] placeholder:text-[#9E8E92] focus:outline-none"
        />
        <kbd className="hidden sm:inline-flex items-center gap-1 rounded bg-[#2A2120] px-1.5 py-0.5 text-[10px] font-mono text-[#D0C5C0] border border-[hsla(340,20%,80%,0.15)]">
          ESC
        </kbd>
      </div>

      <CommandList className="max-h-[340px] overflow-y-auto p-2 scrollbar-thin">
        <CommandEmpty className="py-6 text-center text-xs text-[#9E8E92]">
          No matching system commands or projects found.
        </CommandEmpty>

        <CommandGroup
          heading="Navigation"
          className="px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#9E8E92]"
        >
          <CommandItem
            onSelect={() => handleNavigate("/")}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[#FDFBF7] cursor-pointer select-none data-[selected=true]:bg-[#2A2120] data-[selected=true]:text-[#C98CA2] transition-colors"
          >
            <Home className="h-4 w-4" />
            <span className="flex-1 font-medium">Home & Overview</span>
            <span className="text-[10px] font-mono text-[#9E8E92]">/</span>
          </CommandItem>

          <CommandItem
            onSelect={() => handleNavigate("/projects")}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[#FDFBF7] cursor-pointer select-none data-[selected=true]:bg-[#2A2120] data-[selected=true]:text-[#C98CA2] transition-colors"
          >
            <Layers className="h-4 w-4" />
            <span className="flex-1 font-medium">Flagship Case Studies</span>
            <span className="text-[10px] font-mono text-[#9E8E92]">/projects</span>
          </CommandItem>

          <CommandItem
            onSelect={() => handleNavigate("/about")}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[#FDFBF7] cursor-pointer select-none data-[selected=true]:bg-[#2A2120] data-[selected=true]:text-[#C98CA2] transition-colors"
          >
            <User className="h-4 w-4" />
            <span className="flex-1 font-medium">Experience, Education & Credentials</span>
            <span className="text-[10px] font-mono text-[#9E8E92]">/about</span>
          </CommandItem>

          <CommandItem
            onSelect={() => handleNavigate("/research")}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[#FDFBF7] cursor-pointer select-none data-[selected=true]:bg-[#2A2120] data-[selected=true]:text-[#C98CA2] transition-colors"
          >
            <BookOpen className="h-4 w-4" />
            <span className="flex-1 font-medium">Research Publications</span>
            <span className="text-[10px] font-mono text-[#9E8E92]">/research</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator className="my-1 h-[1px] bg-[hsla(340,20%,80%,0.08)]" />

        <CommandGroup
          heading="System Actions"
          className="px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#9E8E92]"
        >
          <CommandItem
            onSelect={handleCopyEmail}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[#FDFBF7] cursor-pointer select-none data-[selected=true]:bg-[#2A2120] data-[selected=true]:text-[#C98CA2] transition-colors"
          >
            {copiedEmail ? (
              <Check className="h-4 w-4 text-[#85C497]" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            <span className="flex-1 font-medium">
              {copiedEmail ? "Copied to clipboard!" : "Copy Contact Email"}
            </span>
            <span className="text-[10px] font-mono text-[#9E8E92]">
              ashmita.goyal@example.com
            </span>
          </CommandItem>

          <CommandItem
            onSelect={() => {
              closeMenu();
              window.open("/Ashmita_Goyal_Resume.pdf", "_blank");
            }}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[#FDFBF7] cursor-pointer select-none data-[selected=true]:bg-[#2A2120] data-[selected=true]:text-[#C98CA2] transition-colors"
          >
            <FileDown className="h-4 w-4 text-[#C98CA2]" />
            <span className="flex-1 font-medium">Download Resume (PDF)</span>
            <span className="text-[10px] font-mono text-[#C98CA2]">PDF</span>
          </CommandItem>

          <CommandItem
            onSelect={() => {
              closeMenu();
              const el = document.getElementById("flagship-projects");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[#FDFBF7] cursor-pointer select-none data-[selected=true]:bg-[#2A2120] data-[selected=true]:text-[#C98CA2] transition-colors"
          >
            <Sparkles className="h-4 w-4 text-[#C98CA2]" />
            <span className="flex-1 font-medium">Browse Flagship Case Studies</span>
            <span className="text-[10px] font-mono text-[#C98CA2]">PROD</span>
          </CommandItem>

          <CommandItem
            onSelect={() => {
              toggleTheme();
              closeMenu();
            }}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[#FDFBF7] cursor-pointer select-none data-[selected=true]:bg-[#2A2120] data-[selected=true]:text-[#C98CA2] transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-[#C98CA2]" />
            ) : (
              <Moon className="h-4 w-4 text-[#B85B78]" />
            )}
            <span className="flex-1 font-medium">
              Switch to {theme === "dark" ? "Light Mode" : "Dark Mode"}
            </span>
            <span className="text-[10px] font-mono text-[#C98CA2]">THEME</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator className="my-1 h-[1px] bg-[hsla(340,20%,80%,0.08)]" />

        <CommandGroup
          heading="External Links"
          className="px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#9E8E92]"
        >
          <CommandItem
            onSelect={() => {
              closeMenu();
              window.open("https://github.com/Ashmita1206", "_blank");
            }}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[#FDFBF7] cursor-pointer select-none data-[selected=true]:bg-[#2A2120] data-[selected=true]:text-[#C98CA2] transition-colors"
          >
            <GithubIcon className="h-4 w-4" />
            <span className="flex-1 font-medium">GitHub Profile</span>
            <span className="text-[10px] font-mono text-[#9E8E92]">@Ashmita1206</span>
          </CommandItem>

          <CommandItem
            onSelect={() => {
              closeMenu();
              window.open("https://linkedin.com/in/Ashmita1206", "_blank");
            }}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[#FDFBF7] cursor-pointer select-none data-[selected=true]:bg-[#2A2120] data-[selected=true]:text-[#C98CA2] transition-colors"
          >
            <LinkedinIcon className="h-4 w-4" />
            <span className="flex-1 font-medium">LinkedIn Network</span>
          </CommandItem>

          <CommandItem
            onSelect={() => {
              closeMenu();
              window.open("https://x.com/Ashmita1206", "_blank");
            }}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[#FDFBF7] cursor-pointer select-none data-[selected=true]:bg-[#2A2120] data-[selected=true]:text-[#C98CA2] transition-colors"
          >
            <TwitterIcon className="h-4 w-4" />
            <span className="flex-1 font-medium">X / Twitter</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}