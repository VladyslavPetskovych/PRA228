import React, { useState } from "react";
import Logo from "./logo";
import Navigation from "./navigation";
import ContactAndButton from "./contactAndButton";
import MobileMenu from "./mobileMenu";
import { CHRISTMAS } from "../christmas/season";
import ChristmasTree from "../christmas/ChristmasTree";
import Bauble from "../christmas/Bauble";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const burger = (
    <button
      className={`flex lg:hidden ${
        CHRISTMAS ? "" : "ml-auto"
      } flex-col justify-center items-center w-10 h-10 relative group`}
      onClick={toggleMenu}
      aria-label="Відкрити меню"
    >
      <span
        className={`block w-8 h-0.5 bg-brand-beige transition-transform duration-300 ease-in-out ${
          menuOpen ? "rotate-45 translate-y-1.5" : ""
        }`}
      />
      <span
        className={`block w-8 h-0.5 bg-brand-beige my-1 transition-all duration-300 ease-in-out ${
          menuOpen ? "opacity-0" : ""
        }`}
      />
      <span
        className={`block w-8 h-0.5 bg-brand-beige transition-transform duration-300 ease-in-out ${
          menuOpen ? "-rotate-45 -translate-y-1.5" : ""
        }`}
      />
      {CHRISTMAS && <Bauble hidden={menuOpen} />}
    </button>
  );

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-brand-black/90 text-brand-beige backdrop-blur-sm">
        <div className="flex flex-wrap md:flex-nowrap items-center justify-between px-6 md:px-16 md:py-2 gap-y-4">
          <Logo />

          {/* Навігація тільки для md+ (у свята — з ялинкою поруч на lg+) */}
          <div className="hidden md:flex md:items-center md:gap-8">
            <Navigation />
            {CHRISTMAS && <ChristmasTree className="hidden lg:block" />}
          </div>

          {/* Контакти тільки для md+ */}
          <ContactAndButton className="hidden lg:flex" />

          {/* Бургер показуємо для всіх, крім lg+ (у свята — з ялинкою поруч) */}
          {CHRISTMAS ? (
            <div className="ml-auto flex items-center gap-3 lg:hidden">
              <ChristmasTree />
              {burger}
            </div>
          ) : (
            burger
          )}
        </div>
      </header>

      {/* Мобільне меню */}
      <MobileMenu isOpen={menuOpen} toggleMenu={toggleMenu} />
    </>
  );
}

export default Header;
