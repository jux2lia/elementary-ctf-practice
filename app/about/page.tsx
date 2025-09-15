import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-indigo-600 text-white py-8 mb-8 text-center rounded-lg">
        <h1 className="text-3xl font-bold">About Us</h1>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
          <div className="w-full md:w-2/3">
            <h2 className="text-2xl font-bold mb-4">Our Story</h2>
            <div className="space-y-4">
              <p>
                Hi! My name is Julia Schulz, and I'm a senior at Warren Hills High School. Along with my friend Jack
                Bisse, we created this Capture the Flag (CTF) website to introduce elementary school students to the
                world of cybersecurity.
              </p>
              <p>
                This project was intended to be used for Coding with Kids however, I hope that it will have much more
                use beyond this single time event! This year, the programming room for 5th and 6th grade decided to
                shake things up by giving the kids a taste of something new: cybersecurity. With that in mind, we built
                this CTF-style site to introduce key concepts like digital safety, problem-solving, and critical
                thinking through interactive challenges built for elementary and middle school students. If you have any
                questions or need to contact us feel free to reach out at{" "}
                <a href="mailto:schulz.julia.c@gmail.com" className="text-indigo-600 hover:underline">
                  schulz.julia.c@gmail.com
                </a>{" "}
                or{" "}
                <a href="mailto:jacklbisse@gmail.com" className="text-indigo-600 hover:underline">
                  jacklbisse@gmail.com
                </a>
                .
              </p>
              <p className="font-medium">Get coding and have fun!</p>
            </div>
          </div>

          <div className="w-full md:w-1/3 flex flex-col gap-6">
            <div className="text-center">
              <div className="relative w-48 h-48 mx-auto overflow-hidden rounded-lg shadow-md">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fjtzPHpapJVo4CeFl707rCkrMu61rb.png"
                  alt="Julia Schulz"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <p className="mt-2 font-medium">Julia Schulz</p>
              <p className="text-sm text-gray-600">Class of 2025</p>
            </div>

            <div className="text-center">
              <div className="relative w-48 h-48 mx-auto overflow-hidden rounded-lg shadow-md">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-WoALWyOnxDP3FhSMrTP6qVYu4cbNFu.png"
                  alt="Jack Bisse"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <p className="mt-2 font-medium">Jack Bisse</p>
              <p className="text-sm text-gray-600">Class of 2025</p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <Link
          href="/"
          className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
        >
          Back to Challenges
        </Link>
      </div>
    </div>
  )
}
