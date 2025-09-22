"use client";

import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex items-center space-x-2">
                <Image
                  src="/fucan-logo.png"
                  alt="Fucan logo"
                  width={80}
                  height={80}
                  style={{ objectFit: "contain" }}
                />
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          {/* <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a
                href="#features"
                className="text-muted-foreground hover:text-foreground px-3 py-2 text-sm font-medium transition-colors"
              >
                Features
              </a>
              <a
                href="#testimonials"
                className="text-muted-foreground hover:text-foreground px-3 py-2 text-sm font-medium transition-colors"
              >
                Testimonials
              </a>
              <a
                href="#pricing"
                className="text-muted-foreground hover:text-foreground px-3 py-2 text-sm font-medium transition-colors"
              >
                Pricing
              </a>
              <a
                href="#contact"
                className="text-muted-foreground hover:text-foreground px-3 py-2 text-sm font-medium transition-colors"
              >
                Contact
              </a>
            </div>
          </nav> */}

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6 space-x-4">
              {/* <Button variant="ghost" size="sm">
                Sign In
              </Button> */}
              <Button
                size="sm"
                className="bg-[#ffc800] hover:bg-[#ffc800]/90 text-black font-semibold"
                asChild
              >
                <a
                  href="https://www.youtube.com/@fucansports"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Youtube
                </a>
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-border">
              {/* <a
                href="#features"
                className="text-muted-foreground hover:text-foreground block px-3 py-2 text-base font-medium"
              >
                Features
              </a>
              <a
                href="#testimonials"
                className="text-muted-foreground hover:text-foreground block px-3 py-2 text-base font-medium"
              >
                Testimonials
              </a>
              <a
                href="#pricing"
                className="text-muted-foreground hover:text-foreground block px-3 py-2 text-base font-medium"
              >
                Pricing
              </a>
              <a
                href="#contact"
                className="text-muted-foreground hover:text-foreground block px-3 py-2 text-base font-medium"
              >
                Contact
              </a> */}
              <div className="pt-4 pb-3 border-t border-border">
                <div className="flex items-center px-3 space-x-3">
                  {/* <Button variant="ghost" size="sm" className="w-full">
                    Sign In
                  </Button> */}
                  <Button
                    size="sm"
                    className="bg-[#ffc800] hover:bg-[#ffc800]/90 text-black font-semibold w-full"
                    asChild
                  >
                    <a
                      href="https://www.youtube.com/@fucansports"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Youtube
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
