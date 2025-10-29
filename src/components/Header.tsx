"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Logo1 from "../../src/assets/logo1.png";
import "./Header.css";

export default function Header() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ Close when clicking outside (for mobile)
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // ✅ Desktop hover + mobile toggle
  const handleMouseEnter = () => {
    if (!isMobile) setShowDropdown(true);
  };
  const handleMouseLeave = () => {
    if (!isMobile) setShowDropdown(false);
  };
  const handleClick = () => {
    if (isMobile) setShowDropdown((prev) => !prev);
  };

  return (
    <header className="header">
      <div className="header-left">
        {/* Logo */}
        <div className="header-logo">
          <Image src={Logo1} alt="Zhubo Logo" width={50} height={50} />
        </div>

        {/* Navigation */}
        <nav className="nav">
          <Link href="/">主页</Link>
          <Link href="/about">关于我们</Link>

          {/* ✅ Wrap both button & menu in one hover zone */}
          <div
            className="dropdown-container"
            ref={dropdownRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
          >
            <button className="dropdown-btn">
              项目案例 <span className={`arrow ${showDropdown ? "open" : ""}`}>▾</span>
            </button>

            {showDropdown && (
              <div className="dropdown-menu">
                <Link href="/projects/project1" onClick={() => setShowDropdown(false)}>
                  智慧水库信息系统
                </Link>
                <Link href="/projects/project2" onClick={() => setShowDropdown(false)}>
                  基于BIM+5D的轨道交通智慧化管控平台系统
                </Link>
                <Link href="/projects/project3" onClick={() => setShowDropdown(false)}>
                  大场景高精度自动校模及监测系统
                </Link>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
