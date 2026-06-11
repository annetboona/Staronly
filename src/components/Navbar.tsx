function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-gray-800/80 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-6">
          <a href="#home" className="text-white text-xl font-bold">Staronly</a>
          <div className="hidden md:flex items-center gap-4 text-gray-200">
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm">Request Demo</a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar