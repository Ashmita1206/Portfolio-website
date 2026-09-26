"use client";

export default function Footer() {
  return (
    <footer className="border-t border-[hsla(0,0%,100%,0.08)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-8 text-[hsl(215,10%,45%)] text-sm">
          {/* Copyright */}
          <div className="text-center">
            <p>&copy; {new Date().getFullYear()} Ashmita Goyal. All rights reserved.</p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h3 className="text-[hsl(210,20%,98%)] mb-2 font-medium">Quick Links</h3>
            <div className="space-y-1">
              <a href="/" className="hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
                Home
              </a>
              <a href="/projects" className="hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
                Projects
              </a>
              <a href="/about" className="hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
                About
              </a>
              <a href="/research" className="hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
                Research
              </a>
            </div>
          </div>

          {/* System Status */}
          <div className="text-center">
            <h3 className="text-[hsl(210,20%,98%)] mb-2 font-medium">System Status</h3>
            <p className="flex items-center justify-center gap-2">
              <div className="h-2 w-2 bg-[hsl(142,71%,45%)] rounded-full"></div>
              <span>All systems operational</span>
            </p>
            <p className="text-xs mt-1">Node active • Uptime: 99.9%</p>
          </div>

          {/* Social Links */}
          <div className="space-y-2">
            <h3 className="text-[hsl(210,20%,98%)] mb-2 font-medium">Connect</h3>
            <div className="flex justify-center space-x-4">
              <a href="https://github.com/Ashmita1206" target="_blank" rel="noopener noreferrer" className="text-[hsl(215,10%,45%)] hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
                GitHub
              </a>
              <a href="https://linkedin.com/in/Ashmita1206" target="_blank" rel="noopener noreferrer" className="text-[hsl(215,10%,45%)] hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
                LinkedIn
              </a>
              <a href="https://x.com/Ashmita1206" target="_blank" rel="noopener noreferrer" className="text-[hsl(215,10%,45%)] hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
                X
              </a>
            </div>
          </div>
        </div>

        {/* Desktop view - multi-column layout */}
        <div className="md:flex md:justify-between md:items-center mt-8">
          <div className="text-[hsl(215,10%,45%)] text-xs">
            &copy; {new Date().getFullYear()} Ashmita Goyal. All rights reserved.
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-4">
              <div className="h-2 w-2 bg-[hsl(142,71%,45%)] rounded-full"></div>
              <span className="text-[hsl(215,10%,45%)] text-xs">All systems operational</span>
            </div>

            <div className="flex space-x-4">
              <a href="https://github.com/Ashmita1206" target="_blank" rel="noopener noreferrer" className="text-[hsl(215,10%,45%)] hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
                GitHub
              </a>
              <a href="https://linkedin.com/in/Ashmita1206" target="_blank" rel="noopener noreferrer" className="text-[hsl(215,10%,45%)] hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
                LinkedIn
              </a>
              <a href="https://x.com/Ashmita1206" target="_blank" rel="noopener noreferrer" className="text-[hsl(215,10%,45%)] hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
                X
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}