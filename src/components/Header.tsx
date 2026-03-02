import React, { useState, useEffect } from 'react';

interface HeaderProps {
  currentPath?: string;
}

const Header: React.FC<HeaderProps> = ({ currentPath = '/' }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // Check if current path is not home for styling adjustments if needed
  const isHome = currentPath === '/';

  const navItems = [
    { name: 'Home', path: '/' },

    { name: 'Projects', path: '/projects' },
    // { name: 'Associates', path: '/associates' },
    { name: 'Clients', path: '/clients' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled || !isHome ? "py-4 bg-rich-black/90 backdrop-blur-md border-b border-white/5" : "py-8 bg-transparent"}`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="/" className="flex items-center gap-3 group cursor-pointer">
            <span className="font-serif font-bold text-3xl leading-none tracking-tight text-white group-hover:text-rich-gold transition-colors duration-300">
              Shrishti
            </span>
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-gray-400 mt-1">
              Architects
            </span>
          </a>

          <div className="flex items-center gap-8">
            <nav className="hidden md:flex gap-10 font-sans text-xs uppercase tracking-[0.15em] font-medium text-gray-300">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.path}
                  className={`relative hover:text-white transition-colors duration-300 after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-rich-gold after:transition-all after:duration-300 hover:after:w-full ${currentPath === item.path ? "text-white after:w-full" : ""}`}
                >
                  {item.name}
                </a>
              ))}
            </nav>

            <a
              href="https://wa.me/919856589554"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 px-5 py-2 bg-green-600/40 text-white hover:bg-green-600 rounded-full hover:border-rich-gold transition-all duration-300 group"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-white group-hover:fill-green-400 transition-colors"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c1.009.55 2.126.842 3.28.842h.001c3.181 0 5.768-2.586 5.768-5.766.001-3.18-2.587-5.766-5.768-5.766zm-9.268 5.766c0 5.122 4.156 9.29 9.269 9.29 1.624 0 3.129-.413 4.464-1.135l4.832 1.268-1.285-4.717c.801-1.396 1.258-3.013 1.258-4.706 0-5.122-4.156-9.291-9.269-9.291-5.113 0-9.269 4.168-9.269 9.291zm15.205 2.768c-.183-.092-1.082-.534-1.25-.595-.167-.061-.289-.092-.411.092-.123.183-.474.595-.581.717-.107.123-.214.138-.397.046-.183-.092-.774-.285-1.474-.909-.549-.489-.92-1.093-1.028-1.277-.107.183-.011-.283.08-.374.083-.082.183-.214.275-.321.092-.107.122-.183.184-.306.061-.123.03-.229-.015-.321-.046-.092-.411-.992-.564-1.359-.149-.356-.302-.307-.416-.313-.108-.005-.231-.006-.353-.006-.123 0-.321.046-.489.229-.168.183-.642.627-.642 1.529 0 .902.657 1.773.748 1.895.092.123 1.973 3.133 2.767 1.84.793 1.84.529 2.176.497.336-.031 1.082-.442 1.235-.87.153-.427.153-.794.107-.87-.046-.076-.168-.122-.351-.214z" />
              </svg>
              <span className="text-[10px] uppercase font-bold tracking-widest text-white">
                WhatsApp
              </span>
            </a>
          </div>

          <button
            className="md:hidden text-white hover:text-rich-gold transition-colors z-50 relative"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-rich-black/95 backdrop-blur-lg z-40 transition-transform duration-500 ease-in-out md:hidden flex flex-col items-center justify-center gap-8 ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <nav className="flex flex-col items-center gap-8 font-serif text-2xl text-white">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.path}
              className={`hover:text-rich-gold transition-colors ${currentPath === item.path ? "text-rich-gold" : ""}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Header;