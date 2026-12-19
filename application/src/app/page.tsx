const services = [
  {
    title: "Web Design",
    description: "Modern, responsive websites designed around your business goals.",
  },
  {
    title: "Web Development",
    description: "Fast, accessible and maintainable web applications.",
  },
  {
    title: "Digital Branding",
    description: "Consistent digital experiences that strengthen your brand.",
  },
];

const projects = [
  {
    title: "E-Commerce Website",
    category: "Web Development",
    description: "A responsive online shopping experience.",
  },
  {
    title: "Creative Agency",
    category: "Web Design",
    description: "A modern digital presence for a creative business.",
  },
  {
    title: "Business Portfolio",
    category: "Digital Branding",
    description: "A professional website showcasing business services.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <header className="border-b border-slate-800">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
          <a href="#" className="text-2xl font-bold text-cyan-400">
            James Smith.
          </a>

          <div className="flex flex-wrap gap-6 text-sm text-slate-300">
            <a href="#about" className="hover:text-cyan-400">About</a>
            <a href="#services" className="hover:text-cyan-400">Services</a>
            <a href="#projects" className="hover:text-cyan-400">Projects</a>
            <a href="#contact" className="hover:text-cyan-400">Contact</a>
          </div>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-28">
        <p className="mb-5 font-semibold tracking-widest text-cyan-400">
          FREELANCE WEB DESIGNER
        </p>

        <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
          Designing digital experiences that make an impact.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
          Hi, I am James Smith. I create modern, responsive and
          user-friendly websites that help businesses grow online.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-cyan-400 px-7 py-3 font-semibold text-slate-950 hover:bg-cyan-300"
          >
            View My Work
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-slate-600 px-7 py-3 font-semibold hover:border-cyan-400"
          >
            Get In Touch
          </a>
        </div>
      </section>

      <section id="about" className="border-y border-slate-800 bg-slate-900">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="mb-6 text-3xl font-bold">About Me</h2>

          <p className="max-w-3xl text-lg leading-relaxed text-slate-400">
            I am a freelance web designer passionate about creating
            clean, accessible and engaging digital experiences.
            My approach combines creative design with modern web
            technologies to deliver reliable solutions.
          </p>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-10 text-3xl font-bold">My Services</h2>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-xl border border-slate-800 bg-slate-900 p-8"
            >
              <h3 className="mb-4 text-xl font-semibold text-cyan-400">
                {service.title}
              </h3>

              <p className="leading-relaxed text-slate-400">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="border-y border-slate-800 bg-slate-900">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="mb-3 text-3xl font-bold">Featured Projects</h2>
          <p className="mb-10 text-slate-400">Sample portfolio projects.</p>

          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="overflow-hidden rounded-xl border border-slate-700 bg-slate-950"
              >
                <div className="flex h-40 items-center justify-center bg-gradient-to-br from-cyan-900 to-slate-800">
                  <span className="text-xl font-semibold text-cyan-300">
                    {project.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="mb-3 text-xl font-semibold">
                    {project.title}
                  </h3>

                  <p className="text-slate-400">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h2 className="text-4xl font-bold">
          Let us build something great.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-slate-400">
          Interested in working together? Get in touch to discuss
          your next website project.
        </p>

        <a
          href="mailto:james@example.com"
          className="mt-8 inline-block rounded-lg bg-cyan-400 px-8 py-4 font-semibold text-slate-950 hover:bg-cyan-300"
        >
          Contact Me
        </a>
      </section>

      <footer className="border-t border-slate-800 px-6 py-8 text-center text-sm text-slate-500">
        <p>James Smith | Portfolio Demonstration</p>
        <p className="mt-2">
          Built with Next.js. Infrastructure managed with Terraform.
        </p>
      </footer>

    </main>
  );
}
