import code from "../assets/code.jpg";
import laptop from "../assets/laptop.jpg";
import download from "../assets/download (12).jpg";
function Services() {
  const services = [
    {
      title: "Digital Marketing",
      description:
        "Boost your online presence and reach your target audience with our comprehensive digital marketing services.",
      image: download,
    },
    {
      title: "Custom Software Development",
      description:
        "We offer custom software development services tailored to your specific business needs.",
      image: code,
    },
    {
      title: "ICT Training",
      description:
        "Empower your team with our ICT training programs designed to enhance their skills.",
      image: laptop,
    },
  ];

  return (
    <section id="services" className="w-full bg-white py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold text-slate-900">
            Our Professional Services
          </h1>

          <p className="mt-4 text-xl text-gray-600">
            We dedicate our expertise to solving the most painful problems
            across industries.
          </p>

          <span className="mt-2 block text-xl font-semibold text-blue-600">
            Through innovative digital solutions
          </span>
        </div>

        <button className="rounded-md bg-blue-700 px-8 py-4 text-white transition hover:bg-blue-800">
          Work with us now
        </button>
      </div>

      <div className="mx-auto mt-16 grid max-w-7xl gap-8 px-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            <img
              src={service.image}
              alt={service.title}
              className="h-64 w-full object-cover"
            />

            <div className="p-8">
              <h2 className="mb-4 text-3xl font-bold text-slate-900">
                {service.title}
              </h2>

              <p className="mb-8 leading-8 text-gray-600">
                {service.description}
              </p>

              <button className="group flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800">
                Learn More
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-white">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              What most people ask about us
            </h1>
          </div>
        </div>
        <div className="space-y-10">
          <div className="bg-white/10 bacdrop-blur-sm rounded-lg overflow-hidden border">
          </div>
        </div>
      </section>
    </section>
  );
}

export default Services;