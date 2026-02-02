import React from "react";
import { useRoute } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const TreatmentDetail = () => {
  const [, params] = useRoute("/tratamento/:slug");
  const slug = params?.slug;

  const treatments: Record<string, any> = {
    "harmonizacao-orofacial": {
      title: "Harmonização Orofacial",
      description: "Conjunto de procedimentos que buscam equilibrar a estética e funcionalidade da face.",
      fullText: "A Harmonização Orofacial é um conjunto de procedimentos estéticos combinados para melhorar a harmonia do rosto, transformando traços e tratando o envelhecimento facial com uma visão holística e individualizada.",
      image: "https://jrvwtmqn.manus.space/assets/icone_harmonizacao_orofacial-DIl3KuCN.png",
      details: ["Equilíbrio facial", "Redução de rugas", "Contorno definido", "Rejuvenescimento", "Melhora da funcionalidade", "Autoestima renovada"]
    },
    "preenchimento-labial": {
      title: "Preenchimento Labial",
      description: "Aplicação de substâncias para aumentar o volume e definir o contorno dos lábios.",
      fullText: "O preenchimento labial utiliza ácido hialurônico para devolver volume, projetar o lábio e definir o arco do cupido, sempre respeitando a anatomia individual para evitar resultados artificiais.",
      image: "https://jrvwtmqn.manus.space/assets/icone_preenchimento_labial-Dd4CWuLJ.png",
      details: ["Volume natural", "Contorno definido", "Hidratação profunda", "Arco do cupido realçado"]
    },
    "toxina-botulinica": {
      title: "Toxina Botulínica",
      description: "Utilizada para suavizar rugas de expressão e tratar bruxismo.",
      fullText: "Utilizada tanto para fins estéticos (rugas de expressão na testa, pés de galinha) quanto funcionais (bruxismo, cefaleia tensional), proporcionando um aspecto descansado e rejuvenescido.",
      image: "https://jrvwtmqn.manus.space/assets/icone_toxina_botulinica-a17kbvCO.png",
      details: ["Suavização de rugas", "Prevenção de linhas", "Tratamento de bruxismo", "Aspecto natural", "Redução de enxaquecas tensionais"]
    },
    "bichectomia": {
      title: "Bichectomia",
      description: "Procedimento que remove parte do coxim gorduroso das bochechas.",
      fullText: "Remoção parcial das bolas de Bichat para afinar o rosto e destacar as maçãs, proporcionando um contorno facial mais definido e elegante.",
      image: "https://jrvwtmqn.manus.space/assets/icone_bichectomia-CPDPU4Jb.png",
      details: ["Rosto mais fino", "Maçãs do rosto em destaque", "Perfil mais definido", "Cirurgia minimamente invasiva"]
    },
    "bioestimuladores": {
      title: "Bioestimuladores",
      description: "Substâncias que promovem a formação de novo colágeno.",
      fullText: "Substâncias injetáveis que estimulam as células do próprio corpo a produzirem colágeno, melhorando a textura da pele, combatendo a flacidez e devolvendo o viço natural.",
      image: "https://jrvwtmqn.manus.space/assets/icone_bioestimuladores-BF8s--QH.png",
      details: ["Estímulo de colágeno", "Melhora da firmeza", "Textura da pele refinada", "Efeito progressivo e duradouro"]
    },
    "fios-pdo": {
      title: "Fios de PDO",
      description: "Fios para sustentação e rejuvenescimento facial.",
      fullText: "Fios absorvíveis que criam um efeito de lifting imediato e estimulam a produção de colágeno a longo prazo, ideais para tratar flacidez leve a moderada.",
      image: "https://jrvwtmqn.manus.space/assets/icone_fios_pdo-vy421lq1.png",
      details: ["Lifting sem cortes", "Estímulo de colágeno", "Sustentação facial", "Absorção total pelo organismo"]
    },
    "odontologia-estetica": {
      title: "Odontologia Estética",
      description: "Serviços focados na saúde bucal e estética dental.",
      fullText: "Serviços especializados que focam na saúde bucal aliada à estética dental perfeita, garantindo um sorriso branco, alinhado e saudável.",
      image: "https://jrvwtmqn.manus.space/assets/icone_odontologia-CKhhFgvK.png",
      details: ["Clareamento dental", "Lentes de contato", "Saúde gengival", "Sorriso harmônico"]
    }
  };

  const treatment = slug ? treatments[slug] : null;

  if (!treatment) return <div className="min-h-screen flex items-center justify-center font-serif text-3xl">Tratamento não encontrado</div>;

  return (
    <div className="min-h-screen bg-white selection:bg-[#FDE2D9]">
      <div className="container mx-auto max-w-5xl py-32 px-6">
        <a href="/" className="inline-flex items-center gap-4 text-[#8C7B6E] hover:text-[#4A3728] transition-colors mb-16 uppercase tracking-[0.4em] text-[10px] font-bold group">
          <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" /> Voltar para Home
        </a>
        
        <div className="glass-panel p-20 rounded-[4rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FDE2D9]/20 rounded-full blur-3xl -z-10" />
          
          <div className="flex flex-col items-center text-center mb-20">
            <div className="w-24 h-24 mb-12 mix-blend-multiply bg-white rounded-3xl flex items-center justify-center p-4 shadow-xl">
              <img src={treatment.image} alt={treatment.title} className="w-full h-full object-contain" />
            </div>
            <span className="text-[11px] tracking-[0.6em] text-[#8C7B6E] uppercase font-bold mb-6">Tratamento Exclusivo</span>
            <h1 className="font-serif text-7xl md:text-8xl text-[#4A3728] mb-12 italic leading-tight">{treatment.title}</h1>
            <p className="text-2xl text-[#6B5E54] font-light leading-relaxed max-w-3xl text-justify md:text-center">{treatment.fullText}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 pt-16 border-t border-[#FDE2D9]/30">
            {treatment.details.map((detail: string, i: number) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                key={i} 
                className="flex items-center gap-6 p-6 glass-panel rounded-2xl"
              >
                <div className="w-10 h-10 rounded-full bg-[#FDE2D9]/30 flex items-center justify-center shrink-0">
                  <CheckCircle2 size={18} className="text-[#F4A48E]" />
                </div>
                <span className="text-xl font-light text-[#4A3728]">{detail}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-24">
            <Button className="btn-luxury w-full h-24 rounded-[2rem] tracking-[0.5em] text-[11px] uppercase font-black text-white shadow-2xl">
              AGENDAR MINHA AVALIAÇÃO AGORA
            </Button>
            <p className="text-center mt-8 text-[10px] tracking-[0.3em] text-[#8C7B6E] uppercase font-bold opacity-60">Resultados garantidos por Dra. Marcela Puglisi</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreatmentDetail;
