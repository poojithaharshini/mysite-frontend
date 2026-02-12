 "use client";
 export default function Home() {
  return (
    <main className="bg-gray-50 text-gray-800">

      {/* ================= NAVBAR ================= */}
      <nav className="fixed w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Outpro.India</h1>
          <div className="space-x-6 hidden md:block">
            <a href="#about" className="hover:text-black text-gray-600">About</a>
            <a href="#services" className="hover:text-black text-gray-600">Services</a>
            <a href="#contact" className="hover:text-black text-gray-600">Contact</a>
          </div>
        </div>
      </nav>

      {/* Add spacing because navbar is fixed */}
      <div className="pt-24"></div>

      {/* ================= HERO ================= */}
      <section className="text-center py-24 px-6 bg-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Modern Digital Solutions for Growing Businesses
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          We design and develop high-performance, scalable, and visually premium
          digital experiences that build trust and drive results.
        </p>
        <a 
          href="#contact"
          className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition inline-block"
        >
          Get Started
        </a>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="py-20 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">About Us</h2>
        <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto">
          Outpro.India is a modern digital solutions company focused on
          delivering innovative web development, branding, and technology
          services. Our mission is to help organizations establish a strong
          digital presence through scalable and performance-driven solutions.
        </p>
      </section>

      {/* ================= SERVICES ================= */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Our Services</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold mb-4">Web Development</h3>
              <p className="text-gray-600">
                Custom, scalable, and high-performance websites built using
                modern technologies.
              </p>
            </div>

            <div className="p-8 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold mb-4">UI/UX Design</h3>
              <p className="text-gray-600">
                Premium user experiences designed with brand consistency and
                usability in mind.
              </p>
            </div>

            <div className="p-8 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold mb-4">Digital Strategy</h3>
              <p className="text-gray-600">
                Data-driven strategies to improve visibility, engagement, and
                business growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">Contact Us</h2>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = {
              name: e.target.name.value,
              email: e.target.email.value,
              message: e.target.message.value
            };

            try {
              const res = await fetch("http://localhost:5000/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
              });

              if (res.ok) {
                alert("Message sent successfully!");
                e.target.reset();
              } else {
                alert("Error sending message");
              }
            } catch (err) {
              console.log(err);
              alert("Error sending message");
            }
          }}
          className="bg-white p-8 rounded-xl shadow-md space-y-6"
        >
          <div>
            <label className="block mb-2 font-medium">Name</label>
            <input
              type="text"
              name="name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="Enter your name"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              name="email"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Message</label>
            <textarea
              name="message"
              rows={4}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="Write your message"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-black text-white text-center py-6 mt-10">
        © {new Date().getFullYear()} Outpro.India. All rights reserved.
      </footer>

    </main>
  );
}
