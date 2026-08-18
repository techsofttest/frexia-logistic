import { notFound } from "next/navigation";
import ServiceHeaderBanner from "@/components/services/ServiceHeaderBanner";
import BlogArticleBody from "@/components/blog/BlogArticleBody";
import BlogSidebar from "@/components/blog/BlogSidebar";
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
      <ServiceHeaderBanner title={post.title} categoryName="Blog" />

      <section className="w-full py-20 px-6 sm:px-12 md:px-16 lg:px-24 bg-white text-frexia-dark">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <BlogArticleBody post={post} />
          <BlogSidebar recentPosts={recentPosts} />
        </div>
      </section>

      <GetInTouch />
    </main>
  );
}
