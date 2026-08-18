import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="min-h-screen bg-slate-950 text-white">

    <!-- Navbar -->
    <nav class="border-b border-slate-800">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

        <h1 class="text-xl font-bold">
          CloudSite
        </h1>

        <div class="flex gap-6 text-sm text-slate-300">
          <a href="#" class="hover:text-white">Home</a>
          <a href="#" class="hover:text-white">About</a>
          <a href="#" class="hover:text-white">Contact</a>
        </div>

      </div>
    </nav>


    <!-- Hero -->
    <main>
      <section class="mx-auto flex min-h-[70vh] max-w-6xl items-center px-6">

        <div class="max-w-3xl">

          <p class="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Cloud Hosted Website
          </p>

          <h2 class="text-5xl font-bold tracking-tight sm:text-6xl">
            Welcome to my website.
          </h2>

          <p class="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            A simple website built using JavaScript, npm, Vite and Tailwind CSS.
            This application can be deployed to a cloud server.
          </p>

          <div class="mt-8 flex gap-4">

            <a
              href="#"
              class="rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-500"
            >
              Get Started
            </a>

            <a
              href="#"
              class="rounded-lg border border-slate-700 px-6 py-3 font-semibold transition hover:bg-slate-900"
            >
              Learn More
            </a>

          </div>

        </div>

      </section>


      <!-- Features -->
      <section class="border-t border-slate-800">
        <div class="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-3">

          <div class="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 class="text-lg font-semibold">
              Fast
            </h3>

            <p class="mt-2 text-slate-400">
              Built with Vite for a fast development and production workflow.
            </p>
          </div>


          <div class="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 class="text-lg font-semibold">
              Simple
            </h3>

            <p class="mt-2 text-slate-400">
              A lightweight frontend without unnecessary frameworks.
            </p>
          </div>


          <div class="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 class="text-lg font-semibold">
              Cloud Ready
            </h3>

            <p class="mt-2 text-slate-400">
              The production build can be served from a cloud instance.
            </p>
          </div>

        </div>
      </section>

    </main>


    <!-- Footer -->
    <footer class="border-t border-slate-800">
      <div class="mx-auto max-w-6xl px-6 py-6 text-sm text-slate-500">
        © 2026 CloudSite. Built with modern web technologies.
      </div>
    </footer>

  </div>
`