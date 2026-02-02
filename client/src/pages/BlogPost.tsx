import React from "react";
import { useRoute } from "wouter";
import { ArrowLeft } from "lucide-react";

const BlogPost = () => {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug;

  return (
    <div className="min-h-screen bg-white pt-32 pb-24 px-6">
      <div className="container mx-auto max-w-3xl">
        <a href="/blog" className="inline-flex items-center gap-2 text-[#8C7B6E] hover:text-[#4A3728] transition-colors mb-12 uppercase tracking-[0.3em] text-[10px] font-bold">
          <ArrowLeft size={14} /> Voltar para Blog
        </a>
        
        <article className="glass-panel p-16">
          <span className="text-[10px] tracking-[0.3em] text-[#8C7B6E] uppercase block mb-6">Artigo Editorial</span>
          <h1 className="font-serif text-6xl text-[#4A3728] italic mb-12 leading-tight">O conteúdo deste artigo está sendo preparado pela equipe da Dra. Marcela Puglisi.</h1>
          <div className="space-y-8 text-[#6B5E54] font-light leading-relaxed text-xl">
            <p>Em breve, você encontrará aqui informações detalhadas e dicas exclusivas sobre procedimentos estéticos e cuidados com a pele.</p>
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogPost;
