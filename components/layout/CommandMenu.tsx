import * as cmdk from "cmdk";
import Link from "next/link";
import { Mail, Github, Linkedin, X, Rocket, Code, User, Search } from "lucide-react";

export default function CommandMenu() {
  return (
    <cmdk.Dialog>
      <cmdk.DialogOverlay className="bg-[hsl(220,14%,10%)]/80 backdrop-blur-lg" />
      <cmdk.DialogContent className="w-[480px] max-w-[90vw]">
        <cmdk.DialogHeader>
          <h2 className="text-[hsl(210,20%,98%)] font-medium">Command Menu</h2>
          <p className="text-[hsl(215,10%,45%)] text-sm">
            Press ⌘K to open
          </p>
        </cmdk.DialogHeader>
        <cmdk.DialogContent>
          <cmdk.InputPlaceholder>Search or execute a command</cmdk.InputPlaceholder>
          <cmdk.Input />
          <cmdk.Empty>No commands found</cmdk.Empty>

          <cmdk.Group>
            <cmdk.GroupHeading>Navigation</cmdk.GroupHeading>

            <cmdk.Item>
              <Link href="/" passHref>
                <User className="mr-3 h-4 w-4" />
                Home
              </Link>
            </cmdk.Item>

            <cmdk.Item>
              <Link href="/projects" passHref>
                <Rocket className="mr-3 h-4 w-4" />
                Projects
              </Link>
            </cmdk.Item>

            <cmdk.Item>
              <Link href="/about" passHref>
                <Code className="mr-3 h-4 w-4" />
                Experience
              </Link>
            </cmdk.Item>

            <cmdk.Item>
              <Link href="/research" passHref>
                <Search className="mr-3 h-4 w-4" />
                Research
              </Link>
            </cmdk.Item>
          </cmdk.Group>

          <cmdk.Group>
            <cmdk.GroupHeading>Actions</cmdk.GroupHeading>

            <cmdk.Item>
              <Link href="/Ashmita_Goyal_Resume.pdf" target="_blank" rel="noopener noreferrer" passHref>
                <Mail className="mr-3 h-4 w-4" />
                Download Resume
              </Link>
            </cmdk.Item>

            <cmdk.Item>
              <button className="flex w-full items-center justify-start gap-3 text-[hsl(210,20%,98%)] hover:text-[hsl(210,20%,98%)]/80 transition-colors duration-200">
                <Github className="mr-3 h-4 w-4" />
                Toggle Reduced Motion
              </button>
            </cmdk.Item>

            <cmdk.Item>
              <button className="flex w-full items-center justify-start gap-3 text-[hsl(210,20%,98%)] hover:text-[hsl(210,20%,98%)]/80 transition-colors duration-200">
                <Mail className="mr-3 h-4 w-4" />
                Copy Email (ashmita@example.com)
              </button>
            </cmdk.Item>

            <cmdk.Item>
              <button className="flex w-full items-center justify-start gap-3 text-[hsl(210,20%,98%)] hover:text-[hsl(210,20%,98%)]/80 transition-colors duration-200">
                <User className="mr-3 h-4 w-4" />
                Ask AI Assistant
              </button>
            </cmdk.Item>
          </cmdk.Group>

          <cmdk.Group>
            <cmdk.GroupHeading>Quick Links</cmdk.GroupHeading>

            <cmdk.Item>
              <a href="https://github.com/Ashmita1206" target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-start gap-3 text-[hsl(210,20%,98%)] hover:text-[hsl(210,20%,98%)]/80 transition-colors duration-200">
                <Github className="mr-3 h-4 w-4" />
                GitHub Profile
              </a>
            </cmdk.Item>

            <cmdk.Item>
              <a href="https://linkedin.com/in/Ashmita1206" target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-start gap-3 text-[hsl(210,20%,98%)] hover:text-[hsl(210,20%,98%)]/80 transition-colors duration-200">
                <Linkedin className="mr-3 h-4 w-4" />
                LinkedIn Profile
              </a>
            </cmdk.Item>

            <cmdk.Item>
              <a href="https://x.com/Ashmita1206" target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-start gap-3 text-[hsl(210,20%,98%)] hover:text-[hsl(210,20%,98%)]/80 transition-colors duration-200">
                <X className="mr-3 h-4 w-4" />
                X/Twitter
              </a>
            </cmdk.Item>
          </cmdk.Group>
        </cmdk.DialogContent>
      </cmdk.DialogContent>
    </cmdk.Dialog>
  );
}