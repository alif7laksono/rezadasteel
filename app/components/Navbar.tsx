// app/(main)/components/navbar.tsx
"use client";
import { motion } from "framer-motion";
import { Menu, Phone, MessageSquareText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { navLinks, productCategories } from "../data/navbarData";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      {/* Top Bar - Contact Info */}
      <div className="bg-gray-900 text-white py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <Link
              href="tel:+628123456789"
              className="flex items-center hover:text-amber-400 transition-colors"
            >
              <Phone className="w-4 h-4 mr-2" />
              <span>+62 812 3456 789</span>
            </Link>
            <Link
              href="mailto:rezadasteel@example.com"
              className="flex items-center hover:text-amber-400 transition-colors"
            >
              <MessageSquareText className="w-4 h-4 mr-2" />
              <span>rezadasteel@example.com</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-gray-800"
            >
              Tiktok
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-gray-800"
            >
              Instagram
            </Button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Avatar className="w-10 h-10 mr-2 border border-amber-500">
              <AvatarImage src="/images/logo.jpg" />
            </Avatar>
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl font-bold bg-gradient-to-r from-amber-600 to-amber-400 bg-clip-text text-transparent"
            >
              Reza Das Steel
            </motion.span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <motion.div key={link.name} whileHover={{ y: -2 }}>
                <Link
                  href={link.href}
                  className="text-gray-700 hover:text-amber-500 transition-colors font-medium relative group"
                >
                  {link.name}
                  {link.name === "Produk" && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <span className="absolute -right-3 top-1/2 -translate-y-1/2">
                          ⌄
                        </span>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="mt-2 w-48">
                        {productCategories.map((category) => (
                          <DropdownMenuItem key={category.name} asChild>
                            <Link
                              href={category.href}
                              className="cursor-pointer"
                            >
                              {category.name}
                            </Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all group-hover:w-full"></span>
                </Link>
              </motion.div>
            ))}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="bg-amber-600 hover:bg-amber-700 text-white">
                Konsultasi Gratis
              </Button>
            </motion.div>
          </div>

          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-8 mt-10">
                {navLinks.map((link) => (
                  <motion.div
                    key={link.name}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 * navLinks.indexOf(link) }}
                  >
                    <Link
                      href={link.href}
                      className="text-lg font-medium text-gray-700 hover:text-amber-500"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * navLinks.length }}
                >
                  <Button className="w-full bg-amber-600 hover:bg-amber-700">
                    Hubungi Kami
                  </Button>
                </motion.div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
