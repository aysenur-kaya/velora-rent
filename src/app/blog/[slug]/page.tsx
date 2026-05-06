import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ChevronRight, Calendar, Clock, User } from "lucide-react";
import { blogPosts } from "@/data/blog";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  
  if (!post) {
    return { title: "Yazı Bulunamadı" };
  }

  return {
    title: `${post.title} | Velora Rent Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      images: [post.image],
    },
    alternates: {
      canonical: `https://velorarent.com/blog/${post.slug}`,
    }
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  // Schema Markup for Blog Post
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://velorarent.com/blog/${post.slug}`
    },
    "headline": post.title,
    "description": post.excerpt,
    "image": post.image,  
    "author": {
      "@type": "Person",
      "name": post.author
    },  
    "publisher": {
      "@type": "Organization",
      "name": "Velora Rent",
      "logo": {
        "@type": "ImageObject",
        "url": "https://velorarent.com/logo.png"
      }
    },
    "datePublished": post.date
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen bg-background pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          
          {/* Breadcrumbs */}
          <nav className="flex items-center text-sm text-gray-400 mb-8">
            <Link href="/" className="hover:text-primary transition-colors">Ana Sayfa</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-white line-clamp-1">{post.title}</span>
          </nav>

          {/* Article Header */}
          <header className="mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center text-gray-400 text-sm gap-6 border-b border-white/10 pb-8">
              <div className="flex items-center">
                <User className="w-4 h-4 mr-2 text-primary" />
                {post.author}
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-primary" />
                {post.date}
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2 text-primary" />
                {post.readTime} dk okuma süresi
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative h-[300px] md:h-[500px] w-full rounded-2xl overflow-hidden mb-12 border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Article Content */}
          <article className="prose prose-invert prose-lg md:prose-xl max-w-none prose-headings:text-white prose-a:text-primary hover:prose-a:text-primary-dark prose-img:rounded-xl">
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-gray-300 leading-relaxed mb-6">
                {paragraph}
              </p>
            ))}
          </article>

          {/* CTA within Blog */}
          <div className="mt-16 bg-carbon-200 border border-white/10 rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Araç Kiralamaya Hazır mısınız?</h3>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Velora Rent&apos;in geniş Renault Clio filosuyla güvenli ve konforlu bir yolculuğa çıkın. En uygun fiyat avantajlarıyla hemen rezervasyon yapın.
            </p>
            <Link 
              href="/filomuz" 
              className="inline-block px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)]"
            >
              Araçları İncele
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}
