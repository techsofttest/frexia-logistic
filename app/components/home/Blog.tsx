import Image from "next/image";
import Link from "next/link";

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: "Navigating Global Trade and Customs Compliance",
      summary: "With international trade regulations shifting rapidly, our compliance experts share insights on minimizing delays at customs checkpoints.",
      date: "July 28, 2026",
      image: "/news/compliance.jpg",
      category: "COMPLIANCE",
      readTime: "4 MIN READ",
    },
    {
      id: 2,
      title: "Optimizing Marine Cargo with Smart Routing Solutions",
      summary: "Discover how advanced sea freight planning helps companies reduce transit costs while maintaining supply chain transparency.",
      date: "July 22, 2026",
      image: "/news/logistics.jpg",
      category: "LOGISTICS",
      readTime: "5 MIN READ",
    },
    {
      id: 3,
      title: "The Future of Warehousing and Supply Chain Automation",
      summary: "From AI inventory management to smart storage, explore the digital logistics tech stacks optimizing efficiency today.",
      date: "July 15, 2026",
      image: "/news/technology.jpg",
      category: "TECHNOLOGY",
      readTime: "3 MIN READ",
    },
  ];

  return (
    <section className="bg-gray-50 text-frexia-dark w-full py-20 px-16 md:px-24">
      <div className="max-w-7xl mx-auto">
        <span className="text-slate-500 text-xs font-bold tracking-widest uppercase mb-3 block">Updates</span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-slate-800">
            What&apos;s New at <span className="text-slate-700">Frexia</span>
          </h2>
          <Link
            href="#"
            className="shrink-0 inline-flex items-center gap-2 text-frexia-blue font-bold text-sm hover:gap-4 transition-all duration-300 border-b border-frexia-blue/30 pb-1"
          >
            All Articles
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div
              key={article.id}
              className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  quality={95}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-frexia-blue text-white text-[11px] font-bold px-3 py-1 rounded-md">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-7 flex flex-col gap-4 flex-1">
                <div className="flex items-center gap-3 text-xs text-gray-500 font-semibold">
                  <span>{article.date}</span>
                  <span>·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="font-heading font-bold text-2xl text-slate-800 leading-snug group-hover:text-slate-900 transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-gray-700 text-base leading-relaxed line-clamp-3">{article.summary}</p>
                <div className="flex items-center gap-1.5 text-frexia-blue font-bold text-sm pt-3 border-t border-gray-100 mt-auto">
                  Read More
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
