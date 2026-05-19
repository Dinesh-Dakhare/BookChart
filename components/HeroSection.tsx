import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="w-full px-6 py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 rounded-[32px] bg-[#F2E6D1] p-8 lg:grid-cols-3 lg:p-14">
        
        {/* LEFT CONTENT */}
        <div className="space-y-6">
          <h1 className="text-5xl font-bold leading-tight text-black lg:text-7xl">
            Your Library
          </h1>

          <p className="max-w-md text-lg leading-8 text-neutral-600">
            Convert your books into interactive AI conversations.
            Listen, learn, and discuss your favorite reads.
          </p>

          <button className="flex items-center gap-3 rounded-2xl bg-white px-8 py-5 text-2xl font-semibold text-black shadow-sm transition hover:scale-105">
            <span className="text-3xl">+</span>
            Add new book
          </button>
        </div>

        {/* CENTER IMAGE */}
        <div className="flex justify-center">
          <Image
            src="/assets/hero-illustration.png"
            alt="books"
              width={420}
  height={420}
            className="w-[320px] object-contain lg:w-[420px]"
          />
        </div>

        {/* RIGHT CARD */}
        <div className="mx-auto w-full max-w-sm rounded-[28px] bg-white p-8 shadow-sm">
          <div className="space-y-10">
            
            {/* ITEM */}
            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-black text-lg font-semibold">
                1
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-black">
                  Upload PDF
                </h3>
                <p className="mt-2 text-lg text-neutral-500">
                  Add your book file
                </p>
              </div>
            </div>

            {/* ITEM */}
            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-black text-lg font-semibold">
                2
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-black">
                  AI Processing
                </h3>
                <p className="mt-2 text-lg text-neutral-500">
                  We analyze the content
                </p>
              </div>
            </div>

            {/* ITEM */}
            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-black text-lg font-semibold">
                3
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-black">
                  Voice Chat
                </h3>
                <p className="mt-2 text-lg text-neutral-500">
                  Discuss with AI
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}