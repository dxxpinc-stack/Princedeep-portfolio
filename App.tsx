
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ICONS, 
  SERVICES, 
  CERTIFICATIONS 
} from './constants';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Default professional image if profile.jpg is not found
  const placeholderImage = "https://i.ibb.co/8g9SjwTX/Suit-Aesthetic-Men.jpg";

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTheme = useCallback(() => {
    setDarkMode(prev => !prev);
  }, []);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = placeholderImage;
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of the fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      // Update URL hash without reload
      window.history.pushState(null, '', `#${targetId}`);
    }
  };

  const scrollToTop = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState(null, '', window.location.pathname);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950 text-white selection:bg-teal-500/30' : 'bg-slate-50 text-slate-900 selection:bg-teal-500/20'} transition-colors duration-500 overflow-x-hidden`}>
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 border-b ${darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-white/80 border-slate-200'} backdrop-blur-md`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group"
            onClick={scrollToTop}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-teal-500 group-hover:scale-110 transition-transform shadow-lg shadow-teal-500/20">
              <img 
                src="profile.jpg" 
                alt="Logo"
                onError={handleImageError}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-bold text-lg sm:text-xl tracking-tight">Prince</span>
          </motion.div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {['About', 'Services', 'Certifications', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={(e) => handleNavClick(e, item.toLowerCase())}
                className={`text-sm font-medium transition-colors hover:text-teal-500 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}
              >
                {item}
              </a>
            ))}
            <button 
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className={`p-2 rounded-full border transition-all hover:scale-110 ${darkMode ? 'border-slate-800 bg-slate-900 text-yellow-400' : 'border-slate-200 bg-white text-slate-500'}`}
            >
              {darkMode ? ICONS.Sun : ICONS.Moon}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-3">
            <button onClick={toggleTheme} className="p-2" aria-label="Toggle Theme">
              {darkMode ? ICONS.Sun : ICONS.Moon}
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-900' : 'hover:bg-slate-100'}`} 
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? ICONS.X : ICONS.Menu}
            </button>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`md:hidden absolute top-16 sm:top-20 left-0 right-0 overflow-hidden border-b shadow-2xl ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}
            >
              <div className="flex flex-col p-6 gap-2">
                {['About', 'Services', 'Certifications', 'Contact'].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => handleNavClick(e, item.toLowerCase())}
                    className="text-lg font-medium py-3 px-4 rounded-xl hover:bg-teal-500/10 transition-all flex justify-between items-center group"
                  >
                    {item}
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-teal-500">→</span>
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-28 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 scroll-mt-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 sm:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left order-2 md:order-1"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-teal-500/10 text-teal-500 border border-teal-500/20 mb-6 uppercase tracking-widest">
              Available for Freelance
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
              Certified <span className="text-teal-500">Data Pro</span> — I clean and organize perfectly.
            </h1>
            <p className={`text-lg sm:text-xl mb-8 mx-auto md:mx-0 max-w-lg leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              BBA (1st Year) Student @ Bennett University | Digital Marketing Enthusiast | Master of MS Excel Functions.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a 
                href="#services"
                onClick={(e) => handleNavClick(e, 'services')}
                className="w-full sm:w-auto px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white rounded-xl font-bold transition-all transform hover:-translate-y-1 shadow-lg shadow-teal-500/20 text-center"
              >
                View My Services
              </a>
              <a 
                href="#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className={`w-full sm:w-auto px-8 py-4 rounded-xl font-bold border transition-all transform hover:-translate-y-1 text-center ${darkMode ? 'border-slate-800 bg-slate-900/50 hover:bg-slate-800' : 'border-slate-200 bg-white hover:bg-slate-50'}`}
              >
                Contact Me
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative order-1 md:order-2 px-4 sm:px-0"
          >
            <div className="relative mx-auto max-w-[320px] sm:max-w-none">
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="aspect-[3/4] rounded-[2rem] sm:rounded-[3rem] overflow-hidden bg-slate-800/50 border border-slate-700/50 relative z-10 shadow-2xl"
              >
                <img 
                  src="profile.jpg" 
                  alt="Princedeep Singh"
                  onError={handleImageError}
                  className="w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-700"
                />
              </motion.div>
              <div className="absolute -bottom-6 -right-6 sm:-bottom-10 sm:-right-10 w-40 h-40 sm:w-64 sm:h-64 bg-teal-500/20 rounded-full blur-3xl -z-0"></div>
              <div className="absolute -top-6 -left-6 sm:-top-10 sm:-left-10 w-40 h-40 sm:w-64 sm:h-64 bg-teal-500/10 rounded-full blur-3xl -z-0"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-20 sm:py-32 px-4 sm:px-6 scroll-mt-16 ${darkMode ? 'bg-slate-900/50' : 'bg-slate-100'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-10 sm:gap-16 items-center">
            <div className="md:col-span-5 hidden md:block">
              <div className="relative group">
                <div className="aspect-[3/4] rounded-3xl overflow-hidden relative z-10 shadow-2xl border-4 border-white dark:border-slate-800">
                  <img 
                    src="profile.jpg" 
                    alt="Princedeep Singh Professional" 
                    onError={handleImageError}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -inset-4 border-2 border-teal-500/30 rounded-3xl -z-0 group-hover:-inset-6 transition-all duration-500"></div>
              </div>
            </div>
            <div className="md:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-4">
                <span className="w-8 sm:w-12 h-[2px] bg-teal-500"></span>
                Who I Am
              </h2>
              <p className={`text-lg sm:text-xl leading-relaxed mb-6 sm:mb-8 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                I am a dedicated <strong>1st-year BBA student at Bennett University</strong> with a strong focus on <strong>Marketing and Digital Strategy</strong>. 
              </p>
              <p className={`text-lg sm:text-xl leading-relaxed mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Currently, I am building my expertise as a <strong>Digital Marketing Expert</strong> while actively working on real-life demo projects to bridge the gap between theory and practice. My technical foundation is built on <strong>Mastering MS Excel</strong>, where I use advanced functions to represent and analyze data with high precision.
              </p>
              <p className={`text-lg sm:text-xl leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Based in Greater Noida, I am constantly learning and practicing on real-world scenarios to ensure that every project I touch—be it data organization or digital marketing—is executed with professional excellence.
              </p>
              
              <div className="grid grid-cols-2 gap-6 sm:gap-10 mt-10 sm:mt-14">
                <div className="p-4 rounded-2xl bg-teal-500/5 border border-teal-500/10">
                  <div className="text-3xl sm:text-4xl font-bold text-teal-500 mb-1">Advanced</div>
                  <div className={`text-xs sm:text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>MS Excel Functions</div>
                </div>
                <div className="p-4 rounded-2xl bg-teal-500/5 border border-teal-500/10">
                  <div className="text-3xl sm:text-4xl font-bold text-teal-500 mb-1">1st Year</div>
                  <div className={`text-xs sm:text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>BBA Bennett Uni</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 sm:py-32 px-4 sm:px-6 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">What I Offer</h2>
            <p className={`text-base sm:text-lg max-w-2xl mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Specialized business solutions merging technical Excel mastery with modern digital marketing.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {SERVICES.map((service, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className={`p-6 sm:p-8 rounded-2xl sm:rounded-3xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} transition-all group hover:shadow-xl hover:shadow-teal-500/5`}
              >
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center mb-6 transition-colors group-hover:bg-teal-500 group-hover:text-white ${darkMode ? 'bg-slate-800 text-teal-500' : 'bg-slate-50 text-teal-600'}`}>
                  {React.cloneElement(service.icon as any, { className: "w-6 h-6 sm:w-8 sm:h-8" })}
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-3">{service.title}</h3>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className={`py-20 sm:py-32 px-4 sm:px-6 scroll-mt-16 ${darkMode ? 'bg-slate-900/30' : 'bg-slate-50'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">My Certifications</h2>
              <p className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Verified professional credentials from industry leaders.</p>
            </div>
            <div className="hidden md:flex items-center gap-2 text-teal-500 font-semibold">
              Trusted Professional {ICONS.Award}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {CERTIFICATIONS.map((cert, index) => (
              <div 
                key={index}
                className={`flex flex-col p-5 sm:p-6 rounded-2xl border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'} hover:border-teal-500/50 transition-colors`}
              >
                <div className="text-[10px] font-bold text-teal-500 uppercase tracking-widest mb-2">{cert.org}</div>
                <h3 className="text-base sm:text-lg font-bold mb-6 flex-grow leading-tight">{cert.title}</h3>
                <div className="pt-4 border-t border-slate-800/20 dark:border-slate-800 flex justify-between items-center text-[10px] sm:text-xs">
                  <span className={darkMode ? 'text-slate-500' : 'text-slate-400'}>Issued: {cert.issued}</span>
                  <span className="font-mono text-teal-500/40">{cert.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 sm:py-32 px-4 sm:px-6 scroll-mt-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-6 sm:mb-8">Let's Work Together</h2>
          <p className={`text-lg sm:text-xl mb-12 sm:mb-16 px-4 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Ready to organize your data or automate your workflows? Let's connect and discuss your project.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
            <a 
              href="https://www.linkedin.com/in/princedeepsingh2006/"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex flex-col items-center p-6 sm:p-10 rounded-2xl sm:rounded-[2rem] border transition-all hover:border-teal-500 hover:bg-teal-500/5 group ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}
            >
              <div className="mb-4 text-slate-400 group-hover:text-teal-500 group-hover:scale-110 transition-all">
                {ICONS.Linkedin}
              </div>
              <span className="font-bold text-lg">LinkedIn</span>
              <span className="text-[10px] sm:text-xs text-slate-500 mt-2 uppercase tracking-widest font-semibold">Professional Profile</span>
            </a>

            <a 
              href="https://www.fiverr.com/aarav_dataking"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex flex-col items-center p-6 sm:p-10 rounded-2xl sm:rounded-[2rem] border transition-all hover:border-teal-500 hover:bg-teal-500/5 group ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}
            >
              <div className="mb-4 text-slate-400 group-hover:text-teal-500 group-hover:scale-110 transition-all">
                {ICONS.Fiverr}
              </div>
              <span className="font-bold text-lg">Fiverr</span>
              <span className="text-[10px] sm:text-xs text-slate-500 mt-2 uppercase tracking-widest font-semibold">Freelance Services</span>
            </a>

            <a 
              href="mailto:princedeepsingh833@gmail.com"
              className={`flex flex-col items-center p-6 sm:p-10 rounded-2xl sm:rounded-[2rem] border transition-all hover:border-teal-500 hover:bg-teal-500/5 group ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}
            >
              <div className="mb-4 text-slate-400 group-hover:text-teal-500 group-hover:scale-110 transition-all">
                {ICONS.Mail}
              </div>
              <span className="font-bold text-lg">Email</span>
              <span className="text-[10px] sm:text-xs text-slate-500 mt-2 uppercase tracking-widest font-semibold">Direct Contact</span>
            </a>
          </div>

          <div className="mt-16 sm:mt-24 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-500/5 border border-slate-500/10 text-slate-500 text-sm font-medium">
            {ICONS.MapPin} Based in Greater Noida, India
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t ${darkMode ? 'bg-slate-950 border-slate-800 text-slate-500' : 'bg-white border-slate-200 text-slate-400'}`}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <p className="text-sm font-bold text-slate-900 dark:text-white">Princedeep Singh</p>
            <p className="text-xs">© 2024. All rights reserved.</p>
          </div>
          <div className="flex gap-8 text-xs font-semibold">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-teal-500 transition-colors uppercase tracking-widest">Privacy</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-teal-500 transition-colors uppercase tracking-widest">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
