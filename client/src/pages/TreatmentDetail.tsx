import React from "react";
import { useRoute } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const TreatmentDetail = () => {
  const [, params] = useRoute("/tratamento/:slug");
  const slug = params?.slug;

  const treatments: Record<string, any> = {
    "harmonizacao-orofacial": {
      title: "Harmonização Orofacial",
      fullText: "A Harmonização Orofacial é um conjunto de procedimentos estéticos combinados para melhorar a harmonia do rosto, transformando traços e tratando o envelhecimento facial com uma visão holística e individualizada.",
      image: "https://jrvwtmqn.manus.space/assets/icone_harmonizacao_orofacial-DIl3KuCN.png",
      details: ["Equilíbrio facial", "Redução de rugas", "Contorno definido", "Rejuvenescimento"]
    },
    "preenchimento-labial": {
      title: "Preenchimento Labial",
      fullText: "O preenchimento labial utiliza ácido hialurônico para devolver volume, projetar o lábio e definir o arco do cupido, sempre respeitando a anatomia individual para evitar resultados artificiais.",
      image: "https://jrvwtmqn.manus.space/assets/icone_preenchimento_labial-Dd4CWuLJ.png",
      details: ["Volume natural", "Contorno definido", "Hidratação profunda", "Arco do cupido"]
    },
    "toxina-botulinica": {
      title: "Toxina Botulínica",
      fullText: "Utilizada tanto para fins estéticos (rugas de expressão na testa, pés de galinha) quanto funcionais (bruxismo, cefaleia tensional), proporcionando um aspecto descansado e rejuvenescido.",
      image: "https://jrvwtmqn.manus.space/assets/icone_toxina_botulinica-a17kbvCO.png",
      details: ["Suavização de rugas", "Prevenção de linhas", "Tratamento de bruxismo", "Aspecto natural"]
    }
  };

  const treatment = slug ? treatments[slug] : null;

  if (!treatment) return <div>Tratamento não encontrado</div>;

  return (
    <div className="min-h-screen bg-white pt-32 pb-24 px-6">
      <div className="container mx-auto max-w-4xl">
        <a href="/" className="inline-flex items-center gap-2 text-[#8C7B6E] hover:text-[#4A3728] transition-colors mb-12 uppercase tracking-[0.3em] text-[10px] font-bold">
          <ArrowLeft size={14} /> Voltar para Home
        </a>
        
        <div className="glass-panel p-16">
          <div className="flex flex-col items-center text-center mb-16">
            <img src={treatment.image} alt={treatment.title} className="w-20 h-20 mb-10 mix-blend-multiply opacity-60" />
            <h1 className="font-serif text-6xl text-[#4A3728] italic mb-8">{treatment.title}</h1>
            <p className="text-xl text-[#6B5E54] font-light leading-relaxed max-w-2xl">{treatment.fullText}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 pt-12 border-t border-[#FDE2D9]/30">
            {treatment.details.map((detail: string, i: number) => (
              <div key={i} className="flex items-center gap-4 text-[#4A3728]">
                <div className="w-2 h-2 rounded-full bg-[#FDE2D9]" />
                <span className="text-lg font-light">{detail}</span>
              </div>
            ))}
          </div>

          <div className="mt-20">
            <Button className="w-full rounded-none bg-[#FDE2D9] text-[#4A3728] hover:bg-[#FBD5C8] h-20 tracking-[0.5em] text-[11px] uppercase font-bold shadow-none transition-all">
              AGENDAR AVALIAÇÃO AGORA
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreatmentDetail;
