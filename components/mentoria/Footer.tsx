import { siteConfig, whatsappUrl } from "@/config/mentoria";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  const { brand, mentor, legal } = siteConfig;
  return (
    <footer className="border-t border-line bg-[#04070a] pb-28 pt-14 sm:pb-14">
      <div className="container-x">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo height={40} />
            <p className="mt-4 text-sm text-mist">
              Uma iniciativa da{" "}
              {brand.agencyUrl ? (
                <a href={brand.agencyUrl} target="_blank" rel="noopener noreferrer" className="text-snow underline-offset-4 hover:underline">{brand.agency}</a>
              ) : (
                <span className="text-snow">{brand.agency}</span>
              )}
              .
            </p>
            <p className="mt-3 font-display text-xs font-bold tracking-[0.2em] text-cyan/80">{brand.slogan}</p>
          </div>

          <nav aria-label="Contato e informações" className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm">
            <a href={mentor.instagram.url} target="_blank" rel="noopener noreferrer" data-track="instagram_footer" className="inline-flex items-center gap-2 text-mist hover:text-snow">
              <InstagramIcon className="size-4 text-cyan" /> Instagram {mentor.instagram.handle}
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" data-wa-section="rodape" className="inline-flex items-center gap-2 text-mist hover:text-snow">
              <WhatsAppIcon className="size-4 text-cyan" /> WhatsApp
            </a>
            <a href={legal.privacyUrl} className="text-mist hover:text-snow">Política de Privacidade</a>
            <a href={legal.termsUrl} className="text-mist hover:text-snow">Termos de Uso</a>
            <button type="button" data-open-consent className="text-left text-mist hover:text-snow">Preferências de cookies</button>
          </nav>
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <p className="max-w-3xl text-xs leading-relaxed text-mist/70">
            Este programa possui finalidade educacional e não garante ganhos financeiros. Os resultados variam conforme a aplicação das estratégias, dedicação e condições individuais de cada participante.
          </p>
          <p className="mt-4 text-xs text-mist/60">
            © {year} {brand.name} · {brand.agency}{legal.company ? ` · ${legal.company}` : ""}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
