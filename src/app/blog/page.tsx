import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { Calendar, Clock, ChevronRight } from "lucide-react";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog & Araç Kiralama Rehberi | Velora Rent",
  description: "Araç kiralama ipuçları, Renault Clio incelemeleri ve seyahat tavsiyeleri için blogumuzu takip edin.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Velora Rent <span className="text-primary">Blog</span>
          </h1>
          <p className="text-xl text-gray-400">
            Araç kiralama dünyasından haberler, ipuçları ve seyahat rehberleri.
          </p>
        </div>

        {/* Featured Post */}
        {blogPosts.length > 0 && (
          <div className="mb-16">
            <Link href={`/blog/${blogPosts[0].slug}`} className="group block">
              <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden border border-white/10">
                <Image
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full md:w-2/3">
                  <div className="flex items-center text-gray-300 text-sm mb-4 space-x-4">
                    <span className="flex items-center"><Calendar className="w-4 h-4 mr-2" /> {blogPosts[0].date}</span>
                    <span className="flex items-center"><Clock className="w-4 h-4 mr-2" /> {blogPosts[0].readTime} dk okuma</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                    {blogPosts[0].title}
                  </h2>
                  <p className="text-gray-300 text-lg line-clamp-2 mb-6">
                    {blogPosts[0].excerpt}
                  </p>
                  <span className="inline-flex items-center text-primary font-medium">
                    Yazıyı Oku <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.slice(1).map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group h-full">
              <div className="glass-card overflow-hidden h-full flex flex-col transition-all duration-300 hover:border-primary/50">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between text-gray-400 text-xs mb-4">
                    <span className="flex items-center"><Calendar className="w-3 h-3 mr-1.5" /> {post.date}</span>
                    <span className="flex items-center"><Clock className="w-3 h-3 mr-1.5" /> {post.readTime} dk</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="text-sm text-gray-500">{post.author}</span>
                    <span className="text-primary text-sm font-medium flex items-center">
                      Devamı <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
      </div>
    </div>
  );
}
