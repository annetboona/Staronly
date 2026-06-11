export function ContactUs() {
  return (
    <section id="contact" className="w-full bg-gray-100 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          
          {/* Left Side */}
          <div>
            <h1 className="text-5xl font-bold text-slate-900">
              Write Us!
            </h1>

            <p className="mt-6 text-xl leading-8 text-gray-600">
              We dedicate our expertise to solving the most challenging
              problems across industries through innovative digital solutions.
            </p>
          </div>

          {/* Right Side Card */}
          <div className="rounded-3xl bg-white p-8 shadow-2xl">
            <form className="space-y-6">
              <div>
                <label className="mb-2 block font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-slate-700">
                  Message
                </label>
                <textarea
                  
                  placeholder="Write your message..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-25 rounded-lg bg-blue-700 py-3 font-semibold text-white transition hover:bg-blue-800"
              >
                Send
              </button>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}