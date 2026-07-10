import Link from "next/link";

export default function Home() {
  return (
    <>
      <main className="flex flex-col items-center p-24">
        <h1 className="text-lg">Hello world from Next js!</h1>
        <Link href={'/about'}>About</Link>
      </main>
    </>
  );
}
