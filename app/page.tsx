import {
  Briefcase,
  Cpu,
  Palette,
  Bot,
  Map,
  GraduationCap,
  Car,
  BarChart3
} from "lucide-react";

const services = [
  {
    title: 'Business Transformation',
    desc: 'Operational consulting workflow optimization HR operations sales management and collections process restructuring.'
  },
  {
    title: 'Technology Consulting',
    desc: 'Scalable web platforms mobile applications SaaS ecosystems dashboards and enterprise systems.'
  },
  {
    title: 'Product Engineering',
    desc: 'UI UX design product strategy frontend engineering MVP development and customer experience systems.'
  },
  {
    title: 'AI & Automation',
    desc: 'AI workflows automation systems analytics dashboards and intelligent operational visibility.'
  }
]

const timeline = [
  {
    year: '2016',
    title: 'Smart Travel Ecosystem',
    desc: 'Developed a multi-modal travel planning platform integrating metro bus ferry cab and auto ecosystems across Kochi.'
  },
  {
    year: '2017',
    title: 'School Management SaaS',
    desc: 'Launched a GPS-powered school management and school bus tracking platform across multiple institutions.'
  },
  {
    year: '2018',
    title: 'AuSa Ride Sharing Platform',
    desc: 'Built a ride-sharing and feeder auto platform with payment integrations and operational dashboards.'
  },
  {
    year: '2019',
    title: 'GETNOW LMS',
    desc: 'Created a dealership lead management and operations ecosystem for automobile networks.'
  },
  {
    year: '2026',
    title: 'Operational Transformation Consulting',
    desc: 'Expanded into business transformation consulting for HR operations sales marketing and collections management.'
  }
]

const projects = [
  {
    title: 'Smart Transportation Ecosystem',
    study:
      'A multi-modal travel planning ecosystem integrating metro bus ferry auto and cab systems across Kochi with QR ticketing route optimization GPS integrations and administrative dashboards.'
  },
  {
    title: 'School Management SaaS',
    study:
      'A scalable SaaS platform with GPS-based school bus tracking parent teacher and admin applications AI-powered dashboards fee management and analytics.'
  },
  {
    title: 'AuSa Ride Sharing Platform',
    study:
      'An Uber/Ola-like ride-sharing ecosystem for Kochi feeder auto networks with customer apps driver apps UPI payments SOS systems and operational dashboards.'
  },
  {
    title: 'Automobile Dealership LMS',
    study:
      'A mobile-first dealership lead management ecosystem featuring sales tracking dashboards invoicing workflows employee management and real-time performance analytics.'
  }
]

const expertise = [
  'Business-first consulting approach',
  'Operational & transformation expertise',
  'Product and SaaS ecosystem experience',
  'UI UX driven execution philosophy',
  'Agile and Scrum methodology adoption',
  'Scalable workflow and system thinking'
]

const logo = '/logo.png'

export default function GetNowWebsite() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0B0F19] text-white font-sans">
      {/* Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 h-[500px] w-[500px] rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-4">
            <img
              src={logo}
              alt="GETNOW"
              className="h-12 w-auto object-contain"
            />

            <div>
              <h1 className="text-2xl font-light tracking-[0.15em]">
                GET<span className="font-semibold">NOW</span>
              </h1>

              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gray-400">
                Business Transformation & Technology Consulting
              </p>
            </div>
          </div>

          <nav className="hidden gap-8 text-sm text-gray-300 md:flex">
            <a href="#about" className="transition hover:text-white">
              About
            </a>

            <a href="#services" className="transition hover:text-white">
              Services
            </a>

            <a href="#journey" className="transition hover:text-white">
              Journey
            </a>

            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>

            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-medium transition hover:bg-indigo-500"
          >
            Book Consultation
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl gap-16 px-6 pb-32 pt-24 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-gray-300 backdrop-blur-xl">
           

            <span className="h-2 w-2 rounded-full bg-green-400" />

            Since 2016 • Startup India Recognized
          </div>

          <img
            src={logo}
            alt="GETNOW Logo"
            className="mb-10 h-24 w-auto object-contain drop-shadow-[0_0_40px_rgba(79,70,229,0.35)] md:h-32"
          />

          <h2 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Transforming Businesses Through
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              {' '}Technology & Operations
            </span>
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">
            GETNOW Solutions is a business transformation and technology consulting firm delivering scalable digital ecosystems operational excellence and product innovation.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#journey"
              className="rounded-2xl bg-indigo-600 px-7 py-4 font-medium transition hover:bg-indigo-500"
            >
              Explore Our Journey
            </a>

            <a
              href="#projects"
              className="rounded-2xl border border-white/15 bg-white/5 px-7 py-4 font-medium transition hover:bg-white/10"
            >
              View Case Studies
            </a>
          </div>
        </div>

        {/* Dashboard */}
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">
                Operational Analytics
              </p>

              <h3 className="mt-2 text-2xl font-semibold">
                Transformation Dashboard
              </h3>
            </div>

            <div className="rounded-full bg-green-500/20 px-4 py-2 text-sm text-green-400">
              Live Systems
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="rounded-3xl border border-white/5 bg-black/30 p-5">
              <p className="text-sm text-gray-400">Projects</p>

              <h4 className="mt-3 text-4xl font-bold">
                12+
              </h4>
            </div>

            <div className="rounded-3xl border border-white/5 bg-black/30 p-5">
              <p className="text-sm text-gray-400">
                Users Managed
              </p>

              <h4 className="mt-3 text-4xl font-bold">
                50000+
              </h4>
            </div>

            <div className="col-span-2 rounded-3xl border border-white/5 bg-black/30 p-5">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm text-gray-400">Core Expertise</p>

                <span className="text-sm text-indigo-400">
                  Multi-Domain
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  'Business Transformation',
                  'SaaS Platforms',
                  'Mobility Systems',
                  'UI/UX',
                  'Operations Consulting',
                  'Product Engineering'
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-5">
          {[
            ['10+', 'Years Journey'],
            ['4', 'Digital Products'],
            ['50000+', 'Active Users'],
            ['99.9%', 'Platform Uptime'],
            ['Multi', 'Industry Solutions']
          ].map(([value, label]) => (
            <div
              key={label}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center"
            >
              <h3 className="mb-2 text-4xl font-bold">
                {value}
              </h3>

              <p className="text-gray-400">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="mx-auto grid max-w-7xl gap-20 px-6 py-24 lg:grid-cols-2 lg:items-center"
      >
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-indigo-400">
            About GETNOW
          </p>

          <h2 className="text-5xl font-bold leading-tight">
            Built From Real Startup & Operational Experience
          </h2>
        </div>

        <div>
          <p className="mb-8 text-lg leading-8 text-gray-400">
            Established in 2016 GETNOW Solutions evolved from a startup innovation initiative into a business transformation and technology consulting firm.
          </p>

          <p className="text-lg leading-8 text-gray-400">
            From mobility platforms and SaaS ecosystems to operational consulting and enterprise workflow management GETNOW combines strategic thinking product expertise and execution-driven consulting.
          </p>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="mx-auto max-w-7xl px-6 py-24"
      >
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-indigo-400">
            Services
          </p>

          <h2 className="text-5xl font-bold">
            Modern Consulting & Technology Solutions
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-[32px] border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500/40"
            >
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500">
  {service.title === "Business Transformation" && (
    <Briefcase size={28} className="text-white" />
  )}

  {service.title === "Technology Consulting" && (
    <Cpu size={28} className="text-white" />
  )}

  {service.title === "Product Engineering" && (
    <Palette size={28} className="text-white" />
  )}

  {service.title === "AI & Automation" && (
    <Bot size={28} className="text-white" />
  )}
</div>

              <h3 className="mb-5 text-2xl font-semibold">
                {service.title}
              </h3>

              <p className="leading-7 text-gray-400">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Journey */}
      <section
        id="journey"
        className="mx-auto max-w-7xl px-6 py-28"
      >
        <div className="mb-20 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-indigo-400">
            Innovation Journey
          </p>

          <h2 className="text-5xl font-bold">
            A Decade of Product Innovation & Transformation
          </h2>
        </div>

        <div className="space-y-10">
          {timeline.map((item) => (
            <div
              key={item.year}
              className="grid items-start gap-10 rounded-[32px] border border-white/10 bg-white/5 p-10 lg:grid-cols-[180px_1fr]"
            >
              <div>
                <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-5xl font-bold text-transparent">
                  {item.year}
                </span>
              </div>

              <div>
                <h3 className="mb-5 text-3xl font-semibold">
                  {item.title}
                </h3>

                <p className="text-lg leading-8 text-gray-400">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="mx-auto max-w-7xl px-6 py-28"
      >
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-indigo-400">
            Featured Projects
          </p>

          <h2 className="text-5xl font-bold">
            Real Products. Real Operations. Real Impact.
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={index}
              className="rounded-[32px] border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-10 transition hover:border-indigo-500/40"
            >
              <div className="mb-8 flex items-center justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-indigo-500/30 bg-indigo-500/20">
  {project.title === "Smart Transportation Ecosystem" && (
    <Map size={30} className="text-indigo-300" />
  )}

  {project.title === "School Management SaaS" && (
    <GraduationCap size={30} className="text-indigo-300" />
  )}

  {project.title === "AuSa Ride Sharing Platform" && (
    <Car size={30} className="text-indigo-300" />
  )}

  {project.title === "Automobile Dealership LMS" && (
    <BarChart3 size={30} className="text-indigo-300" />
  )}
</div>

                <span className="text-sm text-gray-400">
                  Case Study
                </span>
              </div>

              <h3 className="mb-6 text-3xl font-semibold leading-snug">
                {project.title}
              </h3>

              <details className="group">
                <summary className="cursor-pointer list-none text-indigo-400 transition hover:text-indigo-300">
                  Explore Project →
                </summary>

                <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-6">
                  <h4 className="mb-4 text-xl font-semibold text-white">
                    Case Study Overview
                  </h4>

                  <p className="text-base leading-8 text-gray-400">
                    {project.study}
                  </p>
                </div>
              </details>
            </div>
          ))}
        </div>
      </section>

      {/* Why GETNOW */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-20 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-indigo-400">
              Why GETNOW
            </p>

            <h2 className="text-5xl font-bold leading-tight">
              Business Understanding Meets Technology Execution
            </h2>
          </div>

          <div className="space-y-5">
            {expertise.map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-6 py-5"
              >
                <div className="h-3 w-3 rounded-full bg-indigo-400" />

                <p className="text-lg text-gray-300">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="mx-auto max-w-5xl px-6 py-28 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-indigo-400">
          Founder Vision
        </p>

        <h2 className="mb-10 text-5xl font-bold">
          Built By Builders
        </h2>

        <p className="text-xl leading-9 text-gray-400">
          GETNOW Solutions was founded with a vision to solve real operational and business challenges through scalable technology systems product innovation and execution-focused consulting.
        </p>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-28">
        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-indigo-600/20 to-cyan-500/10 p-16 text-center">
          <div className="absolute inset-0 bg-black/20" />

          <div className="relative z-10">
            <h2 className="mb-8 text-5xl font-bold">
              Ready to Build Smarter Business Systems?
            </h2>

            <p className="mx-auto mb-10 max-w-3xl text-xl leading-8 text-gray-300">
              Let us help you optimize operations modernize systems and build scalable digital ecosystems through consulting strategy and technology.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-2xl bg-white px-8 py-4 text-lg font-semibold text-black transition hover:bg-gray-200"
            >
              Let’s Discuss Your Transformation Journey
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="mx-auto max-w-7xl px-6 py-24"
      >
        <div className="grid gap-20 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-indigo-400">
              Contact
            </p>

            <h2 className="mb-8 text-5xl font-bold">
              Let’s Build Something Meaningful
            </h2>

            <p className="text-lg leading-8 text-gray-400">
              Connect with GETNOW Solutions to discuss operational consulting digital transformation SaaS platforms and scalable business ecosystems.
            </p>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/5 p-10">
           <form
  action="https://api.web3forms.com/submit"
  method="POST"
  className="space-y-6"
>
  <input
    type="hidden"
    name="access_key"
    value="c5bd1831-e441-42b9-81a3-5ff1c734a064"
  />

  <input
    type="text"
    name="name"
    placeholder="Your Name"
    required
    className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 outline-none focus:border-indigo-500"
  />

  <input
    type="email"
    name="email"
    placeholder="Business Email"
    required
    className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 outline-none focus:border-indigo-500"
  />

  <input
    type="text"
    name="company"
    placeholder="Company"
    className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 outline-none focus:border-indigo-500"
  />

  <textarea
    name="message"
    rows={5}
    placeholder="Tell us about your business requirements"
    required
    className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 outline-none focus:border-indigo-500"
  />

  <button
    type="submit"
    className="w-full rounded-2xl bg-indigo-600 py-4 text-lg font-medium transition hover:bg-indigo-500"
  >
    Submit Inquiry
  </button>
</form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-10 border-t border-white/10 bg-black/20 py-10 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <div className="flex items-center gap-4">
            <img
              src={logo}
              alt="GETNOW"
              className="h-12 w-auto object-contain"
            />

            <div>
              <h3 className="text-2xl font-light tracking-[0.15em]">
                GET<span className="font-semibold">NOW</span>
              </h3>

              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-gray-500">
                Transforming Business Through Technology
              </p>
            </div>
          </div>

          <div className="flex gap-8 text-sm text-gray-400">
            <a
              href="https://www.linkedin.com/company/getnow-solutions/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              LinkedIn
            </a>

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              WhatsApp
            </a>

            <a
              href="mailto:info@getnowsolutions.in?subject=GETNOW%20Business%20Inquiry"
              className="hover:text-white transition"
            >
              Email
            </a>

            <a
              href="#contact"
              className="hover:text-white transition"
            >
              Consultation
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
