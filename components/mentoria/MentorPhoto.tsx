import Image from "next/image";
import { UserRound } from "lucide-react";
import type { ImageAsset } from "@/config/mentoria";

/** Moldura da foto oficial do mentor. Sem foto configurada, mostra um espaço reservado discreto. */
export default function MentorPhoto({ photo, priority = false, sizes }: { photo: ImageAsset | null; priority?: boolean; sizes: string }) {
  if (photo) {
    return (
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-top"
      />
    );
  }
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 pb-16 text-center" role="img" aria-label="Espaço reservado para a foto oficial de Luis Fernando Mantovam">
      <div className="grid size-20 place-items-center rounded-full border border-cyan/30 bg-cyan/5">
        <UserRound className="size-9 text-cyan/70" aria-hidden />
      </div>
    </div>
  );
}
