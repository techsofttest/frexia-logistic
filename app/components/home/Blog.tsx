import Image from "next/image";
import Button from "../ui/Button";

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: "Navigating Global Trade and Customs Compliance",
      summary: "With international trade regulations shifting rapidly, our compliance experts share insights on minimizing delays at customs checkpoints.",
      date: "July 28, 2026",
      image: "/news/compliance.jpg",
      category: "COMPLIANCE",
      readTime: "4 MIN READ"
    },
    {
      id: 2,
      title: "Optimizing Marine Cargo with Smart Routing Solutions",
      summary: "Discover how advanced sea freight planning helps companies reduce transit costs while maintaining supply chain transparency.",
      date: "July 22, 2026",
      image: "/news/logistics.jpg",
      category: "LOGISTICS",
      readTime: "5 MIN READ"
    },
    {
      id: 3,
      title: "The Future of Warehousing and Supply Chain Automation",
      summary: "From AI inventory management to smart storage, explore the digital logistics tech stacks optimizing efficiency today.",
      date: "July 15, 2026",
      image: "/news/technology.jpg",
      category: "TECHNOLOGY",
      readTime: "3 MIN READ"
    }
  ];

  return (
    <section className="relative z-30 bg-gray-100 text-frexia-dark w-[95%] self-start px-16 md:px-32 pt-24 pb-24 rounded-tr-[4rem]">
      <div className="max-w-7xl mx-auto">
        <h4 className="text-xs font-semibold tracking-widest text-gray-500 mb-2 uppercase">Updates</h4>
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-heading font-bold text-5xl text-frexia-dark uppercase">
            What's New at <span className="italic text-frexia-orange">Frexia</span>
          </h2>
          <div className="flex items-center gap-2 font-semibold hover:text-frexia-orange transition-colors cursor-pointer">
            All Articles
            <Button variant="circle-icon-dark-static">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div key={article.id} className="flex flex-col bg-white rounded-3xl overflow-hidden transition-all duration-300 group cursor-pointer shadow-sm hover:shadow-lg border border-gray-150">
              {/* Image on Top (flush with edges) */}
              <div className="relative h-56 w-full">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              {/* Content Below */}
              <div className="p-6 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="bg-frexia-dark text-white px-2 py-0.5 rounded text-[11px] font-extrabold">{article.category}</span>
                  <span className="text-gray-550 font-medium">{article.date}</span>
                </div>
                <h3 className="font-heading font-bold text-lg line-clamp-2 transition-colors group-hover:text-frexia-orange text-frexia-dark leading-snug">{article.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">{article.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
