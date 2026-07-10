import { Navbar } from "@/components";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing page",
  description: "Description of about page",
  keywords: ['About Page', 'Diego', 'information'],
};

export default function GeneralLayout({
 children
}: {
 children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="flex flex-col items-center p-24">
        <h1 className="text-lg">Hello world!</h1>
        { children }
      </main>
    </>
  );
}