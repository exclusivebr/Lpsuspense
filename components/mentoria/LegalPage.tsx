import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/mentoria";
import Logo from "./Logo";

export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="container-x max-w-3xl py-12 sm:py-16">
      <a href={siteConfig.path} className="inline-flex items-center gap-2 text-sm text-mist hover:text-snow">
        <ArrowLeft className="size-4" aria-hidden /> Voltar para a página da mentoria
      </a>
      <div className="mt-8"><Logo height={36} /></div>
      <h1 className="mt-10 font-display text-3xl font-extrabold uppercase sm:text-4xl">{title}</h1>
      <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-mist [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-snow [&_strong]:text-snow [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
        {children}
      </div>
    </main>
  );
}
