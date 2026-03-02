import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-rich-charcoal text-white/60 py-20 px-4 md:px-12 font-sans text-xs tracking-wide border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-center lg:justify-between mb-20 gap-y-10">
          <div className="">
            <a
              href="/"
              className="flex gap-1 group items-end cursor-pointer mb-5"
            >
              <span className="font-serif font-bold text-5xl leading-none tracking-tight text-white group-hover:text-rich-gold transition-colors duration-300">
                Shrishti
              </span>
              <span className="font-sans text-2xl uppercase tracking-[0.2em] text-gray-400 mt-1">
                Architects
              </span>
            </a>
            <p className="max-w-xs leading-relaxed text-base font-light">
              Designing spaces that inspire, endure, and elevate the human
              experience.
            </p>
            {/* WhatsApp Button */}
            <a
              href="https://wa.me/919856589554"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center mt-6 items-center gap-3 px-5 py-3 bg-green-600 text-white hover:bg-green-700 transition-all duration-300 rounded-md w-full shadow-md group"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 fill-current group-hover:fill-white transition-colors"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c1.009.55 2.126.842 3.28.842h.001c3.181 0 5.768-2.586 5.768-5.766.001-3.18-2.587-5.766-5.768-5.766zm-9.268 5.766c0 5.122 4.156 9.29 9.269 9.29 1.624 0 3.129-.413 4.464-1.135l4.832 1.268-1.285-4.717c.801-1.396 1.258-3.013 1.258-4.706 0-5.122-4.156-9.291-9.269-9.291-5.113 0-9.269 4.168-9.269 9.291zm15.205 2.768c-.183-.092-1.082-.534-1.25-.595-.167-.061-.289-.092-.411.092-.123.183-.474.595-.581.717-.107.123-.214.138-.397.046-.183-.092-.774-.285-1.474-.909-.549-.489-.92-1.093-1.028-1.277-.107.183-.011-.283.08-.374.083-.082.183-.214.275-.321.092-.107.122-.183.184-.306.061-.123.03-.229-.015-.321-.046-.092-.411-.992-.564-1.359-.149-.356-.302-.307-.416-.313-.108-.005-.231-.006-.353-.006-.123 0-.321.046-.489.229-.168.183-.642.627-.642 1.529 0 .902.657 1.773.748 1.895.092.123 1.973 3.133 2.767 1.84.793 1.84.529 2.176.497.336-.031 1.082-.442 1.235-.87.153-.427.153-.794.107-.87-.046-.076-.168-.122-.351-.214z" />
              </svg>
              <span className="font-sans text-[10px] tracking-widest font-bold">
                Get in Touch
              </span>
            </a>
          </div>

          <div className="text-xl">
            <h4 className="font-bold tracking-widest text-white mb-4">
              Socials
            </h4>
            <ul className="space-y-3 font-light">
              <li>
                <a href="#" className="hover:text-rich-gold transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rich-gold transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rich-gold transition-colors">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rich-gold transition-colors">
                  Youtube
                </a>
              </li>
            </ul>
          </div>

          <div className="text-xl">
            <h4 className="font-bold uppercase tracking-widest text-white mb-4">
              Find us at
            </h4>
            <ul className="space-y-3 font-light">
              <li>
                <a
                  href="https://maps.app.goo.gl/hpDx5wJAaVDuvq5a6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-rich-gold transition-colors"
                >
                  Nehru Nagar East, Bhilai <br />
                  Chhattisgarh, India
                </a>
              </li>
              <li>
                <a href="mailto:shrishtiarchitects@gmail.com" className="hover:text-rich-gold transition-colors">
                  shrishtiarchitects@gmaail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-white    opacity-50">
          <p>&copy; 2026 Shrishti Architects.</p>
          <p>Made by The Blank Thought</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;