import Image from "next/image";
import Link from "next/link";
import InnerPageBanner from "@/components/global/InnerPageBanner";
import GetInTouch from "@/components/home/GetInTouch";
import { blogPosts } from "@/lib/posts";

export const metadata = {
    title: "Blog & Insights | Frexia Logistic LLC",
    description: "Stay updated with the latest news, logistics insights, air/sea freight trends, and trade updates from Frexia Logistic LLC.",
};

export default function BlogListingPage() {
    return (
        <main className="flex flex-col min-h-screen w-full bg-white font-sans">
            {/* 1. Inner Page Banner */}
            <InnerPageBanner
                title={"Logistics Insights &"}
                titleHighlight={"Global Industry News"}
                description={
                    "Explore expert analysis, freight forwarding trends, customs compliance guides, and trade updates from Frexia Logistic LLC."
                }
                bgImage="/banner/b1.jpg"
            />

            {/* 2. Blog Posts Grid */}
            <section className="w-full bg-gray-50 text-frexia-dark py-20 px-16 md:px-24">
                <div className="max-w-7xl mx-auto flex flex-col gap-12">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="text-frexia-blue text-xs font-bold tracking-widest uppercase mb-3 block">
                            Latest Articles
                        </span>
                        <h2 className="font-heading font-bold text-4xl md:text-5xl text-slate-800">
                            News &amp; Industry <span className="text-frexia-blue">Updates</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogPosts.map((post) => (
                            <div
                                key={post.slug}
                                className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
                            >
                                {/* Image */}
                                <Link href={`/blog/${post.slug}`} className="relative h-56 w-full overflow-hidden block">
                                    <Image
                                        src={post.imageUrl}
                                        alt={post.title}
                                        fill
                                        quality={95}
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4 bg-frexia-blue text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                                        {post.category}
                                    </div>
                                </Link>

                                {/* Content */}
                                <div className="p-7 flex flex-col gap-4 flex-1">
                                    <span className="text-xs text-gray-500 font-semibold">{post.date}</span>
                                    <h3 className="font-heading font-bold text-xl text-slate-800 group-hover:text-frexia-blue transition-colors line-clamp-2">
                                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                    </h3>
                                    <p className="text-gray-600 text-sm leading-relaxed flex-1 line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                    <Link
                                        href={`/blog/${post.slug}`}
                                        className="inline-flex items-center gap-2 text-frexia-blue font-bold text-sm hover:underline mt-2"
                                    >
                                        Read Article
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                            <path d="M5 12h14M12 5l7 7-7 7" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Get In Touch */}
            <GetInTouch />
        </main>
    );
}