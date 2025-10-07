// app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-r from-purple-400 to-blue-500 p-6">
      <div className="bg-white shadow-xl p-8 rounded-2xl text-center max-w-md">
        {/* الصورة */}
        <Image
          src="/me.jpg" // لازم تكون الصورة موجودة في مجلد public باسم me.jpg
          alt="Profile photo"
          width={250}
          height={250}
          className="rounded-full shadow-md mx-auto mb-4"
        />

        {/* الاسم والوصف */}
        <h1 className="text-3xl font-bold mb-2">HI I&apos;m Ibro</h1>
        <p className="text-gray-600 mb-4">Professional coder and developer</p>

        {/* الروابط */}
        <div className="flex gap-6 justify-center">
          <a
            href="https://github.com/ibraheemnazar/Ibro"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline font-medium"
          >
            GitHub
          </a>
           
        </div>
        <div>
          <a
            href="https://www.linkedin.com/in/ibraheem-nazar-310613381"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline font-medium"
          >
            LinkedIn
          </a>
          </div> 
       
      </div>
    </main>
  );
}
