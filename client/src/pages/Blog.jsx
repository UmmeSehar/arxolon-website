import React from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { posts } from "../data/blog";

export default function Blog() {
  return (
    <div className="pt-20 bg-[#F8FAFC] text-[#051836] min-h-screen">
      <Seo
        title="Blog — Website, Marketing & Design Tips for Businesses in Pakistan | Arxolon Technologies"
        description="Practical guides from Arxolon Technologies, Lahore: website costs in Pakistan, choosing a website design company, social media marketing, logo design, online stores and video editing for brands."
        path="/blog"
      />
      <section className="py-16 bg-gradient-to-r from-[#051836] via-[#082A5E] to-[#0B428A] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-5xl font-extrabold">Arxolon Blog</h1>
          <p className="mt-3 text-blue-100 max-w-2xl mx-auto text-sm sm:text-base">
            Simple, honest guides on websites, social media marketing and design for businesses in Lahore and across Pakistan.
          </p>
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {posts.map((post) => (
          <article key={post.slug} className="bg-white rounded-3xl border border-blue-100 shadow-md overflow-hidden flex flex-col">
            <Link to={`/blog/${post.slug}`}>
              <img src={post.img} alt={post.imgAlt} width="640" height="352" decoding="async" className="w-full h-48 object-cover" loading="lazy" />
            </Link>
            <div className="p-6 flex flex-col flex-grow">
              <p className="text-xs font-bold text-slate-500 mb-2">
                {post.date} · {post.readTime}
              </p>
              <h2 className="text-lg font-extrabold leading-snug mb-3">
                <Link to={`/blog/${post.slug}`} className="hover:text-[#0B5ED7] transition">
                  {post.title}
                </Link>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed flex-grow">{post.excerpt}</p>
              <Link to={`/blog/${post.slug}`} className="mt-4 text-sm font-extrabold text-[#0B5ED7]">
                Read article →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
