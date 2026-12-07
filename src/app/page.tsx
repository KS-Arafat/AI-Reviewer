import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Check,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import SignInBtn from "@/components/SigninBtn";
import authOpts from "@/lib/authOptions";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

const highlights = [
  {
    icon: MessageCircle,
    title: "Real customer voices",
    description:
      "Browse honest feedback from people who have something to say.",
  },
  {
    icon: Bot,
    title: "A clearer picture",
    description:
      "Use AI sentiment analysis to spot the themes behind the comments.",
  },
  {
    icon: Check,
    title: "Decide with confidence",
    description:
      "Bring customer feedback together before you choose a product.",
  },
];

export default async function Home() {
  const session = await getServerSession(authOpts);
  if (session?.user?.email) redirect("/admin");

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f8f6] text-[#17211d]">
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="AI Reviewer home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#173b32] text-white shadow-sm">
            <Sparkles size={20} aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight">AI Reviewer</span>
        </Link>
        <nav className="flex items-center gap-3 sm:gap-6" aria-label="Main navigation">
          <Link
            href="/product"
            className="hidden text-sm font-medium text-[#52615b] transition hover:text-[#173b32] sm:inline"
          >
            Explore products
          </Link>
          <SignInBtn />
        </nav>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-8 lg:pt-16">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dbe8df] bg-white/80 px-3.5 py-2 text-sm font-medium text-[#3d6658] shadow-sm">
            <Sparkles size={15} aria-hidden="true" />
            A smarter way to shop
          </div>
          <h1 className="max-w-3xl text-balance text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Good choices start with{" "}
            <span className="text-[#477b64]">honest reviews.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#64716b]">
            Explore products, hear what customers think, and use AI-powered
            sentiment insights to see the bigger picture.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/product"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#173b32] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#173b32]/15 transition hover:-translate-y-0.5 hover:bg-[#245345] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#477b64] focus-visible:ring-offset-2"
            >
              Explore products
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <div className="flex min-h-12 items-center justify-center rounded-xl border border-[#dfe5e0] bg-white px-6 py-3 text-sm font-medium text-[#52615b]">
              Thoughtful shopping, made simple
            </div>
          </div>
          <div className="mt-8 flex items-center gap-2 text-sm text-[#69766f]">
            <span className="flex -space-x-1.5" aria-hidden="true">
              <span className="h-3 w-3 rounded-full border-2 border-[#f7f8f6] bg-[#72a78b]" />
              <span className="h-3 w-3 rounded-full border-2 border-[#f7f8f6] bg-[#e6b874]" />
              <span className="h-3 w-3 rounded-full border-2 border-[#f7f8f6] bg-[#91a4cf]" />
            </span>
            Product feedback, brought into focus
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
          <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[#dcece0] blur-3xl" />
          <div className="absolute -bottom-10 -left-7 h-48 w-48 rounded-full bg-[#f4e7d4] blur-3xl" />
          <div className="relative rounded-[2rem] border border-white bg-white p-3 shadow-[0_30px_90px_-40px_rgba(27,65,52,0.35)] sm:p-4">
            <div className="relative aspect-[1.12] overflow-hidden rounded-[1.5rem] bg-[#e9eee9]">
              <Image
                src="/products/product_01.webp"
                alt="Featured product"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 520px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101d18]/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white sm:bottom-7 sm:left-7">
                <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-xs font-medium backdrop-blur-md">
                  <Sparkles size={13} aria-hidden="true" />
                  Community favorite
                </span>
                <p className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Discover what matters
                </p>
                <p className="mt-1 text-sm text-white/80">
                  Every product has a story worth hearing.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 p-2 pt-4 sm:gap-4 sm:p-3 sm:pt-5">
              <div className="rounded-2xl bg-[#f5f7f4] p-4">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#748078]">
                  Customer feedback
                </p>
                <p className="mt-2 text-lg font-semibold">Real perspectives</p>
              </div>
              <div className="rounded-2xl bg-[#edf4ee] p-4">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#63806f]">
                  AI insights
                </p>
                <p className="mt-2 text-lg font-semibold text-[#28533e]">
                  Clearer sentiment
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e7ebe6] bg-white/70">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mb-9 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#648572]">
              Made for better decisions
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Less guesswork. More perspective.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {highlights.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className="rounded-2xl border border-[#e6ebe6] bg-white p-6 shadow-[0_8px_24px_-20px_rgba(23,59,50,0.3)] sm:p-7"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#edf4ee] text-[#397456]">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#99a39c]">
                  0{index + 1}
                </p>
                <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                <p className="mt-2 leading-7 text-[#69766f]">{description}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#173b32] px-6 py-7 text-white sm:flex-row sm:items-center sm:px-9">
            <div>
              <h3 className="text-xl font-semibold">Ready to look closer?</h3>
              <p className="mt-1 text-sm text-white/70">
                Browse the catalog and explore customer feedback.
              </p>
            </div>
            <Link
              href="/product"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#173b32] transition hover:bg-[#eaf2eb]"
            >
              Browse products
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-7 text-sm text-[#7b8780] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span className="font-semibold text-[#42544a]">AI Reviewer</span>
        <span>Customer feedback, made easier to understand.</span>
      </footer>
    </main>
  );
}
