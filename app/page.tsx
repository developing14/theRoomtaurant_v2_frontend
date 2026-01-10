import { ModeToggle } from "@/components/ui/darkmodetrigger";
import Link from "next/link";
import Image from 'next/image'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <header>Header</header>
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Dang Hao Quang
          </h1>
          <Link href={'/register'}>Register</Link>
          <Link href={'/login'}>login</Link>
        <Image
        src='/IMG_2468.jpg'
        alt="myimage"
        width={400}
        height={400}
        quality={75}
        />
        <ModeToggle></ModeToggle>
      </main>
    </div>
  );
}
