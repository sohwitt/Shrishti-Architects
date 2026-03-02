import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <section className="bg-primary-bg pt-24 pb-24 border-t border-gray-200" id="contact-section">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-20 items-start">
        
        {/* Left Side: Info */}
        <div className="w-full lg:w-1/2">
            <h2 className="text-6xl md:text-8xl font-serif font-normal text-white leading-[0.9]">
                Let us <br/>
                build <br/>
                <span className="italic text-rich-gold ml-12">dreams.</span>
            </h2>
            
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                    <h3 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">Studio</h3>
                    <div className="text-white font-serif text-lg space-y-1">
                        <p>123 Nehru Nagar,</p>
                        <p>Bhilai (C.G)</p>
                    </div>
                </div>
                <div>
                    <h3 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">Connect</h3>
                    <div className="text-rich-charcoal font-serif text-lg space-y-2">
                        <p className="hover:text-rich-gold cursor-pointer transition-colors">+91 98565 89554</p>
                        <p className="hover:text-rich-gold cursor-pointer transition-colors mb-4">hello@shrishti.arch</p>
                        
                        {/* WhatsApp Button */}
                        <a href="https://wa.me/919856589554" target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center gap-3 px-5 py-3 bg-green-600 text-white hover:bg-green-700 transition-all duration-300 rounded-md w-full shadow-md group">
                            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current group-hover:fill-white transition-colors" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c1.009.55 2.126.842 3.28.842h.001c3.181 0 5.768-2.586 5.768-5.766.001-3.18-2.587-5.766-5.768-5.766zm-9.268 5.766c0 5.122 4.156 9.29 9.269 9.29 1.624 0 3.129-.413 4.464-1.135l4.832 1.268-1.285-4.717c.801-1.396 1.258-3.013 1.258-4.706 0-5.122-4.156-9.291-9.269-9.291-5.113 0-9.269 4.168-9.269 9.291zm15.205 2.768c-.183-.092-1.082-.534-1.25-.595-.167-.061-.289-.092-.411.092-.123.183-.474.595-.581.717-.107.123-.214.138-.397.046-.183-.092-.774-.285-1.474-.909-.549-.489-.92-1.093-1.028-1.277-.107.183-.011-.283.08-.374.083-.082.183-.214.275-.321.092-.107.122-.183.184-.306.061-.123.03-.229-.015-.321-.046-.092-.411-.992-.564-1.359-.149-.356-.302-.307-.416-.313-.108-.005-.231-.006-.353-.006-.123 0-.321.046-.489.229-.168.183-.642.627-.642 1.529 0 .902.657 1.773.748 1.895.092.123 1.973 3.133 2.767 1.84.793 1.84.529 2.176.497.336-.031 1.082-.442 1.235-.87.153-.427.153-.794.107-.87-.046-.076-.168-.122-.351-.214z"/>
                            </svg>
                            <span className="font-sans text-[10px] uppercase tracking-widest font-bold">WhatsApp</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="w-full lg:w-1/2 bg-white p-8 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.05)] border border-gray-100 relative">
            <h3 className="text-2xl font-serif text-rich-charcoal mb-8">Send us an enquiry</h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="group relative">
                    <input 
                        type="text" 
                        required
                        className="w-full bg-transparent border-b border-gray-300 py-3 text-rich-charcoal font-serif focus:outline-none focus:border-rich-gold transition-colors peer"
                        placeholder=" "
                    />
                    <label className="absolute left-0 top-3 text-gray-400 font-sans text-xs uppercase tracking-widest transition-all duration-300 peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-rich-gold peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-[10px]">
                        Your Name
                    </label>
                </div>

                <div className="group relative">
                    <input 
                        type="email" 
                        required
                        className="w-full bg-transparent border-b border-gray-300 py-3 text-rich-charcoal font-serif focus:outline-none focus:border-rich-gold transition-colors peer"
                        placeholder=" "
                    />
                     <label className="absolute left-0 top-3 text-gray-400 font-sans text-xs uppercase tracking-widest transition-all duration-300 peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-rich-gold peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-[10px]">
                        Email Address
                    </label>
                </div>

                <div className="group relative">
                    <textarea 
                        rows={4}
                        required
                        className="w-full bg-transparent border-b border-gray-300 py-3 text-rich-charcoal font-serif focus:outline-none focus:border-rich-gold transition-colors peer resize-none"
                        placeholder=" "
                    />
                     <label className="absolute left-0 top-3 text-gray-400 font-sans text-xs uppercase tracking-widest transition-all duration-300 peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-rich-gold peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-[10px]">
                        Project Details
                    </label>
                    <p className="text-[10px] text-gray-400 text-right mt-1 font-sans">Max 250 words</p>
                </div>

                <button 
                    type="submit" 
                    className="w-full py-4 bg-rich-black text-white font-sans text-xs uppercase tracking-[0.2em] font-bold hover:bg-rich-gold transition-colors duration-500"
                >
                    Submit Enquiry
                </button>
            </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;