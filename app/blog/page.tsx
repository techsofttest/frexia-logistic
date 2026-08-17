import InnerPageBanner from "@/components/global/InnerPageBanner";
import BlogGrid from "@/components/blog/BlogGrid";
import GetInTouch from "@/components/home/GetInTouch";

export const metadata = {
  title: "Blog & Insights | Frexia Logistic LLC",
  description: "Stay updated with the latest news, logistics insights, air/sea freight trends, and trade updates from Frexia Logistic LLC.",
};

export default function BlogListingPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-white font-sans">
      <InnerPageBanner
        title={"Logistics Insights &"}
        titleHighlight={"Global Industry News"}
        description={
          "Explore expert analysis, freight forwarding trends, customs compliance guides, and trade updates from Frexia Logistic LLC."
        }
        bgImage="/banner/b1.jpg"
      />
      <BlogGrid />
      <GetInTouch />
    </main>
  );
}