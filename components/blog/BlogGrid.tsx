import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/posts";

export default function BlogGrid() {
  return (
    <section className="w-full bg-gray-50 text-frexia-dark py-16 sm:py-20 px-6 sm:px-12 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-frexia-blue text-xs font-bold tracking-widest uppercase mb-2 sm:mb-3 block">
            Latest Articles
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-slate-800">
            News &amp; Industry <span className="text-frexia-blue">Updates</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {blogPosts.map((post) => (
            <div
              key={post.slug}
              className="group flex flex-col bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <Link href={`/blog/${post.slug}`} className="relative aspect-[16/10] w-full overflow-hidden block">
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  quality={95}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-frexia-blue text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                  {post.category}
                </div>
              </Link>

              {/* Content */}
              <div className="p-4 sm:p-7 flex flex-col gap-3 sm:gap-4 flex-1">
                <span className="text-xs text-gray-500 font-semibold hidden sm:block">{post.date}</span>
                <h3 className="font-heading font-bold text-base sm:text-xl text-slate-800 group-hover:text-frexia-blue transition-colors line-clamp-2">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed flex-1 line-clamp-3">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-frexia-blue font-bold text-xs sm:text-sm hover:underline mt-auto"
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
  );
}
