import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ServiceHeaderBanner from "@/components/services/ServiceHeaderBanner";
import GetInTouch from "@/components/home/GetInTouch";
import { getPostBySlug, blogPosts } from "@/lib/posts";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    return { title: "Post Not Found | Frexia Logistic LLC" };
  }

  return {
    title: `${post.title} | Frexia Logistic LLC`,
    description: post.excerpt,
  };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const recentPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 4);

  return (
    <main className="flex flex-col min-h-screen w-full bg-white font-sans">
      {/* 1. Header Banner with Breadcrumb */}
      <ServiceHeaderBanner title={post.title} categoryName="Blog" />

      {/* 2. Article Details */}
      <section className="w-full py-20 px-16 md:px-24 bg-white text-frexia-dark">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Article Content */}
          <article className="lg:col-span-8 flex flex-col gap-8">
            {/* Metadata Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3.5 py-1 bg-frexia-blue-light text-frexia-blue text-xs font-bold rounded-full">
                {post.category}
              </span>
              <span className="text-slate-500 text-xs font-semibold flex items-center gap-1.5">
                <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {post.date}
              </span>
            </div>

            {/* Featured Image */}
            <div className="relative h-80 md:h-[460px] w-full rounded-2xl overflow-hidden shadow-xl border border-gray-100">
              <Image
                src={post.imageUrl}
                alt={post.title}
                fill
                quality={95}
                priority
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="object-cover object-center"
              />
            </div>

            {/* Content Body */}
            <div
              className="prose lg:prose-lg max-w-none text-gray-700 leading-relaxed font-medium space-y-4"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Return Link */}
            <div className="pt-8 border-t border-gray-100 flex items-center justify-between">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-frexia-blue hover:text-white rounded-xl text-slate-700 font-bold text-sm transition-all duration-300"
              >
                ← Back to All Articles
              </Link>
            </div>
          </article>

          {/* Right Column: Sidebar Recent Articles */}
          <aside className="lg:col-span-4 sticky top-28 h-fit self-start flex flex-col gap-8">
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 shadow-sm">
              <h3 className="font-heading font-bold text-xl text-slate-800 mb-6 pb-3 border-b border-gray-200">
                Recent Articles
              </h3>
              <div className="flex flex-col gap-5">
                {recentPosts.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="group flex gap-4 items-center"
                  >
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-gray-100">
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex flex-col gap-1 flex-1">
                      <span className="text-[11px] font-bold text-frexia-blue">{item.category}</span>
                      <h4 className="font-heading font-bold text-sm text-slate-800 group-hover:text-frexia-blue transition-colors line-clamp-2 leading-snug">
                        {item.title}
                      </h4>
                      <span className="text-[11px] text-gray-400 font-medium">{item.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Consultation CTA */}
            <div className="bg-frexia-blue text-white rounded-2xl p-8 relative overflow-hidden shadow-xl flex flex-col gap-4">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
              <span className="text-white/80 text-xs font-bold uppercase tracking-widest">
                Global Trade Advisory
              </span>
              <h4 className="font-heading font-bold text-2xl text-white">
                Have Shipping Questions?
              </h4>
              <p className="text-white/90 text-sm leading-relaxed">
                Connect with our freight forwarding specialists today for personalized trade advice and instant quotes.
              </p>
              <Link
                href="/contact-us"
                className="mt-2 inline-flex items-center justify-center gap-2 bg-white text-frexia-blue px-6 py-3 rounded-xl font-bold text-sm hover:bg-orange-50 transition-colors shadow-md"
              >
                Contact Us
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. Get In Touch */}
      <GetInTouch />
    </main>
  );
}
