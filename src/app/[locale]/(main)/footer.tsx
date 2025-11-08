import React from "react";
import {
  Phone,
  Mail,
  Linkedin,
  Facebook,
  Instagram,
  ArrowRight,
  MessageCircle,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-[#33A5AA] pt-28 text-[#33A5AA] font-inter">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 md:grid-cols-5 gap-10 relative">
        {/* Column 1: Logo and Contact */}
        <div className="space-y-6 md:col-span-2">
          <Link href="/" className="inline-block">
            <Image
              src="/assets/home/logo.png"
              alt="KLUGSYS LOGO"
              width={150}
              height={90}
              className="object-contain"
            />
          </Link>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#33A5AA]" />
              <span className="text-[#33A5AA]">+971 50 923 6017</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#33A5AA]" />
              <span className="text-[#33A5AA]">info@hayy.ai</span>
            </div>
          </div>
        </div>



        {/* Column 2: Quick Links */}
        <div className="space-y-6 text-sm md:px-8">
          <h4 className="text-lg font-semibold text-black">Quick Links</h4>
          <ul className="space-y-3">
            {[
              "Home",
              "About",
              "Properties",
              "Services",
              "Blog",
              "Talk to Our Consultant",
            ].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-black hover:text-[#33A5AA] transition-all duration-200"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Newsletter & Social */}
        <div className="space-y-6 text-sm md:col-span-2">
          <div>
            <h4 className="text-lg font-semibold text-black mb-3">
              Subscribe to our Newsletter
            </h4>
            <div className="flex items-center max-w-md bg-[#33A5AA]/10 rounded-lg overflow-hidden shadow-sm ring-1 ring-[#33A5AA]/30 focus-within:ring-[#33A5AA]">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-2 bg-transparent focus:outline-none text-black text-sm placeholder-[#33A5AA]/60"
              />
              <button className="bg-[#33A5AA] p-2 text-white hover:bg-[#2b9aa0] transition-all">
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-black mb-2">
              Follow Us
            </h4>
            <div className="flex items-center gap-4 text-[#33A5AA]">
              {[
                { icon: <Linkedin className="h-7 w-7" />, label: "LinkedIn" },
                { icon: <Facebook className="h-7 w-7" />, label: "Facebook" },
                { icon: <Instagram className="h-7 w-7" />, label: "Instagram" },
                { icon: <XIcon />, label: "X (Twitter)" },
              ].map(({ icon, label }, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-[#33A5AA] hover:text-[#2b9aa0] transition-colors"
                  aria-label={label}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>


{/* Bottom Bar */}
<div className="w-full bg-white border-t border-[#33A5AA] py-6 ml-8 mr-8 mt-8">
  <div className="max-w-6xl mx-auto px-6">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center relative">

      {/* Left Section - Branding and Copyright */}
      <div className="flex flex-col items-start md:items-center lg:items-start">
        <div className="text-[#33A5AA] text-2xl font-bold mb-2" style={{ fontFamily: 'cursive' }}>
          hayy.ai
        </div>
        <p className="text-black text-xs">
          HAYY.AI, INC. ©2025 ALL RIGHTS RESERVED
        </p>
      </div>

      {/* Middle Section - Social Media Icons */}
      <div className="flex justify-center">
        <div className="flex gap-6">
          <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-[#2b9aa0] transition-colors">
            <Facebook className="h-7 w-7 text-[#33A5AA]" />
          </a>
          <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-[#2b9aa0] transition-colors">
            <XIcon />
          </a>
          <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-[#2b9aa0] transition-colors">
            <Linkedin className="h-7 w-7 text-[#33A5AA]" />
          </a>
          <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-[#2b9aa0] transition-colors">
            <Instagram className="h-7 w-7 text-[#33A5AA]" />
          </a>
        </div>
      </div>

      {/* Right Section - Links and Interactive Buttons */}
      <div className="flex items-center justify-end gap-6">
        <div className="flex flex-col gap-2">
          <a href="#" className="text-black text-sm hover:text-[#2b9aa0] transition-colors">
            TERMS OF SERVICE
          </a>
          <a href="#" className="text-black text-sm hover:text-[#2b9aa0] transition-colors">
            PRIVACY POLICY
          </a>
          <a href="#" className="text-black text-sm hover:text-[#2b9aa0] transition-colors">
            TRANSPARENCY IN COVERAGE
          </a>
        </div>

      </div>

      {/* Vertical Dividers */}
      <div className="hidden md:block absolute left-1/3 top-0 h-full w-px bg-[#33A5AA]/20" />
      <div className="hidden md:block absolute left-2/3 top-0 h-full w-px bg-[#33A5AA]/20" />
    </div>
  </div>
</div>


    </footer>
  );
};

export default Footer;
