import { useState } from 'react'

function AboutUs() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0)

  const faqItems = [
    {
      question: 'What is Savacle?',
      answer:
        'Savacle is our flagship solution for savings cooperatives and micro to medium businesses, helping them manage operations and accounting through modern digitization.',
    },
    {
      question: 'How can Staronly help my business grow?',
      answer:
        'We deliver tailored digital products and consulting that improve productivity, reduce risk, and create better customer experiences for cooperatives, SMEs, and public institutions.',
    },
    {
      question: 'Why choose our team?',
      answer:
        'Our team combines deep technical skill with industry-focused strategy to build reliable, future-ready software that keeps your organization moving forward.',
    },
  ]

  return (
    <section id="about" className="bg-gradient-to-br from-blue-700 via-blue-600 to-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center lg:gap-24">
          <div className="space-y-10">
            <div className="max-w-xl">
              <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
                Here's how we can help
                <br />
                your business !
              </h1>
            </div>

            <div className="space-y-6 text-lg leading-9 text-slate-100 lg:text-xl">
              <p>
                In today's fast-paced digital economy, "good enough" is a risk your business cannot afford. At Staronly Ltd, we don't just provide software; we provide a decade of technical mastery and strategic insight designed to transform your operations from the ground up.
              </p>

              <p>
                Whether you are a local cooperative looking to digitize financial records or a growing SME aiming to dominate the digital marketplace, our approach is centered on three core pillars: clarity, performance, and trust.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-2rem border border-white/10 bg-white/5 blur-xl" />
            <div className="relative overflow-hidden rounded-2rem border border-white/15 bg-white/10 p-8 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
              <div className="mb-8">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-200">FAQ</p>
                <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">What most people ask about us !</h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
                  Explore the most common questions about Staronly and how our solutions help businesses stay ahead.
                </p>
              </div>

              <div className="space-y-4">
                {faqItems.map((item, index) => {
                  const isOpen = activeIndex === index
                  return (
                    <div
                      key={item.question}
                      className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/10 backdrop-blur-xl transition-all duration-300"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveIndex(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-lg font-semibold text-white transition hover:bg-white/10"
                        aria-expanded={isOpen}
                      >
                        <span>{item.question}</span>
                        <span className={`text-xl transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                          ▲
                        </span>
                      </button>
                      {isOpen && (
                        <div className="border-t border-white/10 px-6 py-5 text-base leading-7 text-slate-200">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;