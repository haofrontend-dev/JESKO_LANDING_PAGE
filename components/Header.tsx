"use client";

export default function Header() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-between items-center px-8 md:px-12 py-8 mix-blend-difference text-white pointer-events-auto">
      <div className="hidden md:flex gap-2 text-[11px] uppercase tracking-widest font-bold items-center">
        <a href="#about" onClick={(e) => handleScroll(e, 'about')} className="hover:bg-white/20 px-4 py-2 rounded-full transition-all duration-300">About</a>
        <a href="#fleet" onClick={(e) => handleScroll(e, 'fleet')} className="hover:bg-white/20 px-4 py-2 rounded-full transition-all duration-300">Our Fleet</a>
        <a href="#advantages" onClick={(e) => handleScroll(e, 'advantages')} className="hover:bg-white/20 px-4 py-2 rounded-full transition-all duration-300">Advantages</a>
        <a href="#global" onClick={(e) => handleScroll(e, 'global')} className="hover:bg-white/20 px-4 py-2 rounded-full transition-all duration-300">Global</a>
      </div>
      <div>
        <h1 className="text-2xl tracking-[0.3em] font-light uppercase">Jesko Jets</h1>
      </div>
      <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-widest font-bold">
        <span>+971 54 432 5050</span>
        <a href="mailto:info@jeskojets.com" className="hover:opacity-60 transition-opacity">info@jeskojets.com</a>
      </div>
    </header>
  );
}
