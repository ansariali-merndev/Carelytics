import Link from "next/link";

export const metadata = {
  title: "Home | Carelytics",
};

export default function Home() {
  return (
    <section className="flex flex-col gap-6 items-center justify-center">
        <h2>Home Page</h2>
        <Link className="btn" href={"/dashboard"}>Get Started</Link>
    </section>
  );
}
