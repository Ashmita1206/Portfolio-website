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
} from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/ui/Icons";
import { useCommandMenu } from "./CommandMenuContext";

export default function CommandMenu() {
  const { isOpen, setIsOpen, closeMenu } = useCommandMenu();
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
      overlayClassName="fixed inset-0 z-50 bg-[hsl(220,15%,6%)]/80 backdrop-blur-md transition-all duration-200"
      contentClassName="fixed left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-xl rounded-xl border border-[hsla(0,0%,100%,0.1)] bg-[hsl(220,14%,10%)]/95 p-0 shadow-2xl backdrop-blur-xl focus:outline-none"
    >
      <div className="flex items-center border-b border-[hsla(0,0%,100%,0.08)] px-4 py-3">
        <Terminal className="mr-2 h-4 w-4 text-[hsl(185,85%,55%)] opacity-80" />
        <CommandInput
          placeholder="Type a command, project name, or action..."
          className="flex h-8 w-full bg-transparent text-sm text-[hsl(210,20%,98%)] placeholder:text-[hsl(215,10%,45%)] focus:outline-none"
        />
        <kbd className="hidden sm:inline-flex items-center gap-1 rounded bg-[hsl(220,12%,16%)] px-1.5 py-0.5 text-[10px] font-mono text-[hsl(215,12%,70%)] border border-[hsla(0,0%,100%,0.06)]">
          ESC
        </kbd>
      </div>

      <CommandList className="max-h-[340px] overflow-y-auto p-2 scrollbar-thin">
        <CommandEmpty className="py-6 text-center text-xs text-[hsl(215,10%,45%)]">
          No matching system commands or projects found.
        </CommandEmpty>

        <CommandGroup
          heading="Navigation"
          className="px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[hsl(215,10%,45%)]"
        >
          <CommandItem
            onSelect={() => handleNavigate("/")}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[hsl(210,20%,98%)] cursor-pointer select-none data-[selected=true]:bg-[hsl(220,12%,16%)] data-[selected=true]:text-[hsl(185,85%,55%)] transition-colors"
          >
            <Home className="h-4 w-4" />
            <span className="flex-1 font-medium">Home & Overview</span>
            <span className="text-[10px] font-mono text-[hsl(215,10%,45%)]">/</span>
          </CommandItem>

          <CommandItem
            onSelect={() => handleNavigate("/projects")}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[hsl(210,20%,98%)] cursor-pointer select-none data-[selected=true]:bg-[hsl(220,12%,16%)] data-[selected=true]:text-[hsl(185,85%,55%)] transition-colors"
          >
            <Layers className="h-4 w-4" />
            <span className="flex-1 font-medium">Flagship Case Studies</span>
            <span className="text-[10px] font-mono text-[hsl(215,10%,45%)]">/projects</span>
          </CommandItem>

          <CommandItem
            onSelect={() => handleNavigate("/about")}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[hsl(210,20%,98%)] cursor-pointer select-none data-[selected=true]:bg-[hsl(220,12%,16%)] data-[selected=true]:text-[hsl(185,85%,55%)] transition-colors"
          >
            <User className="h-4 w-4" />
            <span className="flex-1 font-medium">Experience & Systems Philosophy</span>
            <span className="text-[10px] font-mono text-[hsl(215,10%,45%)]">/about</span>
          </CommandItem>

          <CommandItem
            onSelect={() => handleNavigate("/research")}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[hsl(210,20%,98%)] cursor-pointer select-none data-[selected=true]:bg-[hsl(220,12%,16%)] data-[selected=true]:text-[hsl(185,85%,55%)] transition-colors"
          >
            <BookOpen className="h-4 w-4" />
            <span className="flex-1 font-medium">Research Publications</span>
            <span className="text-[10px] font-mono text-[hsl(215,10%,45%)]">/research</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator className="my-1 h-[1px] bg-[hsla(0,0%,100%,0.06)]" />

        <CommandGroup
          heading="System Actions"
          className="px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[hsl(215,10%,45%)]"
        >
          <CommandItem
            onSelect={handleCopyEmail}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[hsl(210,20%,98%)] cursor-pointer select-none data-[selected=true]:bg-[hsl(220,12%,16%)] data-[selected=true]:text-[hsl(185,85%,55%)] transition-colors"
          >
            {copiedEmail ? (
              <Check className="h-4 w-4 text-[hsl(142,71%,45%)]" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            <span className="flex-1 font-medium">
              {copiedEmail ? "Copied to clipboard!" : "Copy Contact Email"}
            </span>
            <span className="text-[10px] font-mono text-[hsl(215,10%,45%)]">
              ashmita.goyal@example.com
            </span>
          </CommandItem>

          <CommandItem
            onSelect={() => {
              closeMenu();
              window.open("/Ashmita_Goyal_Resume.pdf", "_blank");
            }}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[hsl(210,20%,98%)] cursor-pointer select-none data-[selected=true]:bg-[hsl(220,12%,16%)] data-[selected=true]:text-[hsl(185,85%,55%)] transition-colors"
          >
            <FileDown className="h-4 w-4 text-[#FCF1D0]" />
            <span className="flex-1 font-medium">Download Resume (PDF)</span>
            <span className="text-[10px] font-mono text-[#FCF1D0]">PDF</span>
          </CommandItem>

          <CommandItem
            onSelect={() => {
              closeMenu();
              const el = document.getElementById("flagship-projects");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[hsl(210,20%,98%)] cursor-pointer select-none data-[selected=true]:bg-[hsl(220,12%,16%)] data-[selected=true]:text-[hsl(185,85%,55%)] transition-colors"
          >
            <Sparkles className="h-4 w-4 text-[#FCF1D0]" />
            <span className="flex-1 font-medium">Browse Flagship Case Studies</span>
            <span className="text-[10px] font-mono text-[#FCF1D0]">PROD</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator className="my-1 h-[1px] bg-[hsla(0,0%,100%,0.06)]" />

        <CommandGroup
          heading="External Links"
          className="px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[hsl(215,10%,45%)]"
        >
          <CommandItem
            onSelect={() => {
              closeMenu();
              window.open("https://github.com/Ashmita1206", "_blank");
            }}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[hsl(210,20%,98%)] cursor-pointer select-none data-[selected=true]:bg-[hsl(220,12%,16%)] data-[selected=true]:text-[hsl(185,85%,55%)] transition-colors"
          >
            <GithubIcon className="h-4 w-4" />
            <span className="flex-1 font-medium">GitHub Profile</span>
            <span className="text-[10px] font-mono text-[hsl(215,10%,45%)]">@Ashmita1206</span>
          </CommandItem>

          <CommandItem
            onSelect={() => {
              closeMenu();
              window.open("https://linkedin.com/in/Ashmita1206", "_blank");
            }}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[hsl(210,20%,98%)] cursor-pointer select-none data-[selected=true]:bg-[hsl(220,12%,16%)] data-[selected=true]:text-[hsl(185,85%,55%)] transition-colors"
          >
            <LinkedinIcon className="h-4 w-4" />
            <span className="flex-1 font-medium">LinkedIn Network</span>
          </CommandItem>

          <CommandItem
            onSelect={() => {
              closeMenu();
              window.open("https://x.com/Ashmita1206", "_blank");
            }}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[hsl(210,20%,98%)] cursor-pointer select-none data-[selected=true]:bg-[hsl(220,12%,16%)] data-[selected=true]:text-[hsl(185,85%,55%)] transition-colors"
          >
            <TwitterIcon className="h-4 w-4" />
            <span className="flex-1 font-medium">X / Twitter</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}