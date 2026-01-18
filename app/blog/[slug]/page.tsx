import { posts } from "@/lib/blog-data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

// Generate static params for all posts
export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const post = posts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <article className="pt-32 pb-20 md:pt-48 md:pb-32">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-zinc-500 hover:text-black mb-12 transition-colors"
          >
            <ArrowLeft size={20} /> Back to Blog
          </Link>

          <header className="mb-12">
            <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400 mb-6 font-mono">
              <span className="flex items-center gap-1">
                <Calendar size={14} /> {post.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} /> {post.readTime}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold font-heading mb-6 leading-tight">
              {post.title}
            </h1>
            <div className="flex gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-zinc-100 text-zinc-600 px-3 py-1 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div className="prose prose-lg prose-zinc max-w-none">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>
        </div>
      </article>
    </main>
  );
}
