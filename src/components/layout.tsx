import { Quote } from "lucide-react";
export function Layout() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* TOP QUOTE SECTION */}
      <div className="relative flex items-center justify-center w-full h-90 bg-[#0b1026] text-white overflow-hidden">
        <h1 className="text-9xl font-bold text-white/5  tracking-wider select-none absolute">
          Staronly
        </h1>

        <div className="relative text-center max-w-3xl px-6">
          <div className="flex justify-center mb-6 text-blue-500">
            <Quote size={40} />
          </div>

          <p className="text-xl md:text-3xl font-semibold leading-relaxed">
            Excellence is not an option; it is the <br />
            only standard we accept.
          </p>
        </div>
      </div>

      {/* FOOTER SECTION */}
      <section className="bg-black w-full py-10 flex flex-wrap justify-around text-white">

        {/* Useful Links */}
        <div>
          <h1 className="text-2xl font-bold mb-3">Useful links</h1>

          <ul className="space-y-2 text-gray-400">
            <li className="cursor-pointer hover:text-white"
              onClick={() => scrollToSection("home")}>
              Home
            </li>

            <li className="cursor-pointer hover:text-white"
              onClick={() => scrollToSection("products")}>
              Products
            </li>

            <li className="cursor-pointer hover:text-white"
              onClick={() => scrollToSection("services")}>
              Services
            </li>

            <li className="cursor-pointer hover:text-white"
              onClick={() => scrollToSection("about")}>
              About us
            </li>
          </ul>
        </div>

        {/* FAQs */}
        <div>
          <h1 className="text-2xl font-bold mb-3">FAQs</h1>

          <ul className="space-y-2 text-gray-400">
            <li
              className="cursor-pointer hover:text-white"
              onClick={() => scrollToSection("faq")}
            >
              What is Staronly?
            </li>

            <li
              className="cursor-pointer hover:text-white"
              onClick={() => scrollToSection("faq")}
            >
              How to get started?
            </li>

            <li
              className="cursor-pointer hover:text-white"
              onClick={() => scrollToSection("pricing")}
            >
              Pricing plans
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h1 className="text-2xl font-bold mb-3">Contact Us</h1>
          <p className="text-gray-400">support@staronly.rw</p>
          <p className="text-gray-400">@_staronly.rw</p>
        </div>
      </section>
    </>
  );
}