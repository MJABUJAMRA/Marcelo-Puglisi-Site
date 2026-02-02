import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";

const Blog = () => {
  const posts = [
    {
      title: "Harmonização Orofacial: O que você precisa saber",
      excerpt: "Descubra tudo sobre este tratamento revolucionário que está transformando sorrisos.",
      date: "15 Jan 2025",
      slug: "harmonizacao-orofacial-guia"
    },
    {
      title: "Cuidados pós-tratamento: Dicas essenciais",
      excerpt: "Saiba como cuidar da sua pele após os procedimentos para melhores resultados.",
      date: "10 Jan 2025",
      slug: "cuidados-pos-tratamento"
    },
    {
      title: "Toxina Botulínica: Mitos e verdades",
      excerpt: "Esclarecemos as principais dúvidas sobre este tratamento popular.",
      date: "05 Jan 2025",
      slug: "toxina-botulinica-mitos-verdades"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-32 pb-24 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-24">
          <a href="/" className="inline-flex items-center gap-2 text-[#8C7B6E] hover:text-[#4A3728] transition-colors mb-12 uppercase tracking-[0.3em] text-[10px] font-bold">
            <ArrowLeft size={14} /> Home
          </a>
          <h1 className="font-serif text-7xl text-[#4A3728] italic">O Blog</h1>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {posts.map((post, i) => (
            <a key={i} href={`/blog/${post.slug}`} className="glass-card p-12 group block">
              <span className="text-[10px] tracking-[0.3em] text-[#8C7B6E] uppercase block mb-6">{post.date}</span>
              <h2 className="font-serif text-3xl text-[#4A3728] italic mb-8 group-hover:text-[#F4A48E] transition-colors leading-tight">{post.title}</h2>
              <p className="text-base text-[#6B5E54] font-light leading-relaxed mb-10">{post.excerpt}</p>
              <div className="flex items-center gap-4 text-[10px] tracking-[0.4em] uppercase font-bold text-[#4A3728]">
                Ler Artigo <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
