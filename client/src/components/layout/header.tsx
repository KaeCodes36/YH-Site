import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function Header() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path: string) => location === path;

  const navigation = [
    { name: "Home", href: "/" },
    { 
      name: "Services", 
      href: "/services",
      dropdown: [
        { name: "Office Painting", href: "/services/office-painting" },
        { name: "Warehouse Painting", href: "/services/warehouse-painting" },
        { name: "Industrial Painting", href: "/services/industrial-painting" },
        { name: "Retail Painting", href: "/services/retail-painting" },
      ]
    },
    { name: "About Us", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="bg-white shadow-sm relative z-50">
      {/* Top contact bar */}
      <div className="bg-slate-800 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            <div className="flex space-x-6">
              <span><i className="fas fa-phone mr-2"></i>+27 11 123 4567</span>
              <span><i className="fas fa-envelope mr-2"></i>info@yellowhats.co.za</span>
            </div>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-yellowhats-400 transition-colors">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="hover:text-yellowhats-400 transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="hover:text-yellowhats-400 transition-colors">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="#" className="hover:text-yellowhats-400 transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-yellowhats-500 rounded-full flex items-center justify-center">
                <i className="fas fa-hard-hat text-white text-xl"></i>
              </div>
            </div>
            <div className="ml-3">
              <h1 className="text-2xl font-bold text-slate-800">YellowHats</h1>
              <p className="text-sm text-slate-600">Commercial Painters</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.dropdown ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger className="text-slate-700 hover:text-yellowhats-600 font-medium transition-colors flex items-center">
                        {item.name} <i className="fas fa-chevron-down ml-1 text-xs"></i>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-64">
                        {item.dropdown.map((subItem) => (
                          <DropdownMenuItem key={subItem.name} asChild>
                            <Link href={subItem.href} className="cursor-pointer">
                              {subItem.name}
                            </Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <Link
                      href={item.href}
                      className={`font-medium transition-colors ${
                        isActive(item.href) 
                          ? "text-yellowhats-600" 
                          : "text-slate-700 hover:text-yellowhats-600"
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link href="/contact">
              <Button className="bg-yellowhats-500 hover:bg-yellowhats-600 text-white font-semibold shadow-lg">
                Request Free Quote
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm">
                  <i className="fas fa-bars text-xl"></i>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {navigation.map((item) => (
                    <div key={item.name}>
                      {item.dropdown ? (
                        <div>
                          <div className="font-medium text-slate-700 mb-2">{item.name}</div>
                          <div className="pl-4 space-y-2">
                            {item.dropdown.map((subItem) => (
                              <Link
                                key={subItem.name}
                                href={subItem.href}
                                className="block text-slate-600 hover:text-yellowhats-600 transition-colors"
                                onClick={() => setIsOpen(false)}
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <Link
                          href={item.href}
                          className={`block font-medium transition-colors ${
                            isActive(item.href) 
                              ? "text-yellowhats-600" 
                              : "text-slate-700 hover:text-yellowhats-600"
                          }`}
                          onClick={() => setIsOpen(false)}
                        >
                          {item.name}
                        </Link>
                      )}
                    </div>
                  ))}
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-yellowhats-500 hover:bg-yellowhats-600 text-white font-semibold">
                      Request Free Quote
                    </Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
