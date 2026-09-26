import { CommandDialog as Dialog, CommandEmpty as Empty, CommandGroup as Group, CommandInput as Input, CommandItem as Item, CommandList as List, CommandLoading as Loading, CommandSeparator as Separator } from "cmdk";
import Link from "next/link";
import { Mail, ExternalLink, Globe, X, Rocket, Code, User, Search } from "lucide-react";

export default function CommandMenu() {
  return (
    <Dialog
      overlayClassName="bg-[hsl(220,14%,10%)]/80 backdrop-blur-lg"
      contentClassName="w-[480px] max-w-[90vw] py-4"
    >
      <div className="px-4">
        <div className="flex flex-col space-y-4">
          <div className="flex flex-col space-y-2">
            <h2 className="text-[hsl(210,20%,98%)] font-medium">Command Menu</h2>
            <p className="text-[hsl(215,10%,45%)] text-sm">
              Press ⌘K to open
            </p>
          </div>

          {/* Input with placeholder */}
          <div className="relative">
            <Input className="mt-2 block w-full rounded-md border-[hsla(0,0%,100%,0.1)] bg-[hsl(220,14%,10%)]/20 px-3 py-2 text-[hsl(210,20%,98%)]/90 ring-1 ring-[hsla(0,0%,100%,0.1)] focus:bg-[hsl(220,14%,10%)]/30 focus:ring-[hsl(185,85%,55%)]/20" />
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(215,10%,45%)] text-sm pointer-events-none">
              Search or execute a command
            </div>
          </div>

          <Empty className="py-2 text-center text-[hsl(215,10%,45%)]">
            No commands found
          </Empty>

          <Group>
            <div className="px-2 pt-2 pb-1 text-[hsl(215,10%,45%)] text-xs font-medium">
              Navigation
            </div>

            <Item>
              <Link href="/" passHref>
                <User className="mr-3 h-4 w-4" />
                Home
              </Link>
            </Item>

            <Item>
              <Link href="/projects" passHref>
                <Rocket className="mr-3 h-4 w-4" />
                Projects
              </Link>
            </Item>

            <Item>
              <Link href="/about" passHref>
                <Code className="mr-3 h-4 w-4" />
                Experience
              </Link>
            </Item>

            <Item>
              <Link href="/research" passHref>
                <Search className="mr-3 h-4 w-4" />
                Research
              </Link>
            </Item>
          </Group>

          <Group>
            <div className="px-2 pt-2 pb-1 text-[hsl(215,10%,45%)] text-xs font-medium">
              Actions
            </div>

            <Item>
              <Link href="/Ashmita_Goyal_Resume.pdf" target="_blank" rel="noopener noreferrer" passHref>
                <Mail className="mr-3 h-4 w-4" />
                Download Resume
              </Link>
            </Item>

            <Item>
              <button className="flex w-full items-center justify-start gap-3 text-[hsl(210,20%,98%)] hover:text-[hsl(210,20%,98%)]/80 transition-colors duration-200">
                <ExternalLink className="mr-3 h-4 w-4" />
                Toggle Reduced Motion
              </button>
            </Item>

            <Item>
              <button className="flex w-full items-center justify-start gap-3 text-[hsl(210,20%,98%)] hover:text-[hsl(210,20%,98%)]/80 transition-colors duration-200">
                <Mail className="mr-3 h-4 w-4" />
                Copy Email (ashmita@example.com)
              </button>
            </Item>

            <Item>
              <button className="flex w-full items-center justify-start gap-3 text-[hsl(210,20%,98%)] hover:text-[hsl(210,20%,98%)]/80 transition-colors duration-200">
                <User className="mr-3 h-4 w-4" />
                Ask AI Assistant
              </button>
            </Item>
          </Group>

          <Group>
            <div className="px-2 pt-2 pb-1 text-[hsl(215,10%,45%)] text-xs font-medium">
              Quick Links
            </div>

            <Item>
              <a href="https://github.com/Ashmita1206" target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-start gap-3 text-[hsl(210,20%,98%)] hover:text-[hsl(210,20%,98%)]/80 transition-colors duration-200">
                <Globe className="mr-3 h-4 w-4" />
                GitHub Profile
              </a>
            </Item>

            <Item>
              <a href="https://linkedin.com/in/Ashmita1206" target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-start gap-3 text-[hsl(210,20%,98%)] hover:text-[hsl(210,20%,98%)]/80 transition-colors duration-200">
                <ExternalLink className="mr-3 h-4 w-4" />
                LinkedIn Profile
              </a>
            </Item>

            <Item>
              <a href="https://x.com/Ashmita1206" target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-start gap-3 text-[hsl(210,20%,98%)] hover:text-[hsl(210,20%,98%)]/80 transition-colors duration-200">
                <X className="mr-3 h-4 w-4" />
                X/Twitter
              </a>
            </Item>
          </Group>
        </div>
      </div>
    </Dialog>
  );
}