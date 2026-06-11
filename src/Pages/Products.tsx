import { Check, Bolt, Shield, Sparkles } from 'lucide-react'
import rura from "../assets/rura.jpg"
import rbc from "../assets/rbc.jpg"
import sanlam from "../assets/sanlam.jpg"
import rssb from "../assets/rssb.jpg"
import OIP from "../assets/OIP.jpg"

const products = [
  {
    title: 'Ahwii',
    icon: Bolt,
    bgClass: 'bg-sky-600 text-white',
    buttonText: 'Request demo →',
    features: [
      'Salon staff management',
      'Inventory and supply chain management',
      'Much more features',
    ],
  },
  {
    title: 'Savacle',
    icon: Shield,
    bgClass: 'bg-white text-slate-900',
    buttonText: 'Request demo →',
    features: [
      'Savings cooperation management',
      'Digitized loans and savings committees',
      'Accounting and cash flow analytics',
    ],
  },
  {
    title: 'Your desired product',
    icon: Sparkles,
    bgClass: 'bg-white text-slate-900',
    buttonText: 'Talk to us →',
    features: [
      'Any software you want',
      'Star level solution with the best performance',
      'Support and regular updates',
    ],
  },
]

export default function Products() {
  return (
    <section id="products" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
       <div className='flex flex-wrap items-center justify-center gap-20'>
        <a href="https://www.rssb.rw" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-700">
          <img src={rssb} alt="RSSB Logo" className="h-15 w-25" />
        </a>
        <a href="https://www.rswitch.co.rw" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-500">
          <img src={OIP} alt="RSwitch Logo" className="h-20 w-25" />
        </a>
        <a href="https://www.rura.rw" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-700">
          <img src={rura} alt="Rura Logo" className="h-20 w-25" />
        </a>
        <a href="https://www.sanlam.rw" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-700">
          <img src={sanlam} alt="Sanlam Logo" className="h-20 w-25" />
        </a>
        <a href="https://www.rbc.gov.rw" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-700">
          <img src={rbc} alt="RBC Logo" className="h-20 w-25" />
        </a>
       </div>
        <h1 className="text-center text-6xl font-bold text-slate-900 mt-20">
          Use <span className="text-sky-600">our products!</span>
        </h1>

        <div className="text-center mt-4 text-xl p-4 text-gray-600">
            <p>
                We're currently under development of two key flagship solutions,focusing on savings</p>

                  <p>cooperations and micro to medium businesses,solving their management and accounting
                <p className=""> through digitization.</p> 
            </p>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {products.map((product) => {
            const Icon = product.icon
            return (
              <div
                key={product.title}
                className={`${product.bgClass} rounded-2rem p-8 shadow-[0_30px_60px_-30px_rgba(15,23,42,0.35)]`}
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 mb-8">
                  <Icon size={28} className="text-white" />
                </div>

                <h2 className="text-3xl font-semibold mb-8">{product.title}</h2>

                <ul className="space-y-5">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span
                        className={`mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full ${
                          product.bgClass.includes('bg-white')
                            ? 'bg-sky-600 text-white'
                            : 'bg-white text-sky-600'
                        }`}
                      >
                        <Check size={16} />
                      </span>
                      <span className="text-base leading-7">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`mt-10 w-full rounded-2xl border px-5 py-3 text-sm font-semibold transition ${
                    product.bgClass.includes('bg-white')
                      ? 'border-slate-200 bg-white text-slate-900 hover:bg-slate-50'
                      : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {product.buttonText}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}