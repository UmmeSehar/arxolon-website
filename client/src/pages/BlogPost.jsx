import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import Seo from "../components/Seo";
import { postBySlug, posts } from "../data/blog";

const SITE = "https://www.arxolontechnologies.com";

export default function BlogPost() {
  const { slug } = useParams();
  const post = postBySlug(slug);
  if (!post) return <Navigate to="/blog" replace />;
  const others = [
    ...posts.filter((p) => p.slug !== slug && p.relatedService && p.relatedService === post.relatedService),
    ...posts.filter((p) => p.slug !== slug && p.relatedService !== post.relatedService),
  ].slice(0, 4);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
    {
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    image: SITE + post.img,
    author: { "@type": "Organization", name: "Arxolon Technologies", url: SITE },
    publisher: { "@type": "Organization", name: "Arxolon Technologies", url: SITE },
    mainEntityOfPage: `${SITE}/blog/${post.slug}`,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: SITE + "/blog" },
        { "@type": "ListItem", position: 3, name: post.title, item: `${SITE}/blog/${post.slug}` },
      ],
    },
    ],
  };

  return (
    <div className="pt-20 bg-[#F8FAFC] text-[#051836] min-h-screen">
      <Seo title={post.metaTitle} description={post.metaDescription} path={`/blog/${post.slug}`} image={post.img} schema={schema} type="article" />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <nav aria-label="Breadcrumb" className="text-xs font-bold text-slate-500 mb-3">
          <Link to="/" className="text-[#0B5ED7]">Home</Link> {" / "}
          <Link to="/blog" className="text-[#0B5ED7]">Blog</Link> · {post.date} · {post.readTime}
        </nav>
        <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-6">{post.title}</h1>
        <img src={post.img} alt={post.imgAlt} width="1280" height="853" loading="eager" fetchPriority="high" decoding="async" className="w-full aspect-[3/2] object-cover rounded-3xl border border-blue-100 shadow-md mb-10" />
        {post.sections.map((sec) => (
          <section key={sec.h} className="mb-8">
            <h2 className="text-xl sm:text-2xl font-extrabold mb-3">{sec.h}</h2>
            {sec.p.map((para, i) => (
              <p key={i} className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">{para}</p>
            ))}
          </section>
        ))}
        {post.relatedService && (
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mt-10">
            Related service:{" "}
            <Link to={`/services/${post.relatedService}`} className="text-[#0B5ED7] font-extrabold">
              explore this service at Arxolon Technologies
            </Link>{" "}
            or see <Link to="/services" className="text-[#0B5ED7] font-extrabold">all our digital services in Lahore</Link>.
          </p>
        )}
        <div className="bg-white rounded-3xl border border-blue-100 p-6 sm:p-8 text-center mt-12">
          <h2 className="text-xl sm:text-2xl font-extrabold mb-3">Need help with your website or marketing?</h2>
          <p className="text-sm sm:text-base text-slate-600 mb-5">
            Arxolon Technologies, Lahore — websites, social media, design and video for growing businesses in Pakistan.
          </p>
          <a
            href="https://wa.me/923241282633?text=Hello%20Arxolon%20Technologies!%20I%20read%20your%20blog%20and%20want%20to%20discuss%20my%20project."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-sm shadow-md transition"
          >
            <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
          </a>
        </div>
        {others.length > 0 && (
          <>
            <h2 className="text-xl sm:text-2xl font-extrabold mt-12 mb-4">More from the blog</h2>
            <div className="space-y-3">
              {others.map((p) => (
                <Link key={p.slug} to={`/blog/${p.slug}`} className="block bg-white rounded-2xl border border-blue-100 p-5 font-extrabold text-sm hover:border-[#0B5ED7] hover:text-[#0B5ED7] transition">
                  {p.title}
                </Link>
              ))}
            </div>
          </>
        )}
      </article>
    </div>
  );
}
