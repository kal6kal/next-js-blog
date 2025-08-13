import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f7f7] text-[#4b3832] font-sans">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold mb-6">Welcome to Café Giyon</h1>

        <Image
          src="/logo.webp"  // Put your logo file inside the public folder
          alt="Café Giyon Logo"
          width={150}
          height={150}
          className="mx-auto mb-10"
        />

        <div className="max-w-2xl mx-auto bg-[#f1e6d8] rounded-lg p-8 shadow-md mb-10">
          <p className="text-lg font-semibold text-[#4b3832] leading-relaxed">
            Your cozy corner in the heart of the city. Experience authentic Ethiopian coffee,
            freshly baked pastries, and the warmth of true hospitality.
          </p>
        </div>

        <Link
          href="/blog"
          className="inline-block bg-[#4b3832] text-white px-6 py-3 rounded-lg shadow hover:bg-[#3a2e2a] transition-colors"
        >
          Read Our Blog
        </Link>
      </section>

      {/* Blog Preview Section */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-semibold mb-8 text-center">From Our Coffee Blog</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Discovering Ethiopian Coffee Culture",
              body: "Explore the birthplace of coffee and its rich traditions...",
            },
            {
              title: "Top Cafes to Visit in Addis Ababa",
              body: "From traditional coffee ceremonies to modern espresso bars...",
            },
            {
              title: "How to Brew Perfect Ethiopian Coffee at Home",
              body: "Learn the traditional brewing methods and tips for the best cup...",
            },
          ].map((post, idx) => (
            <article
              key={idx}
              className="bg-[#f1e6d8] rounded-lg shadow hover:shadow-lg transition-shadow p-6"
            >
              <h3 className="text-xl font-semibold mb-2 text-[#4b3832]">{post.title}</h3>
              <p className="text-[#5a4631] text-sm mb-4">{post.body}</p>
              <Link
                href="/blog"
                className="text-[#4b3832] hover:underline font-medium"
              >
                Read More →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-[#f1e6d8] py-16 mt-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-4">About Café Giyon</h2>
          <p className="text-[#5a4631] max-w-2xl mx-auto mb-6">
            At Café Giyon, coffee is more than a drink — it's a tradition, a gathering,
            and a taste of Ethiopian heritage. Join us for a cup, a story,
            and an unforgettable experience.
          </p>
          <Link
            href="/about"
            className="bg-[#4b3832] text-white px-6 py-3 rounded-lg shadow hover:bg-[#3a2e2a] transition-colors"
          >
            Learn More
          </Link>
        </div>
      </section>
    </main>
  );
}
