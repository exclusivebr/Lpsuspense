type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  align?: "left" | "center";
  id?: string;
};

export default function SectionHeading({ eyebrow, title, children, align = "center", id }: Props) {
  const center = align === "center";
  return (
    <div className={`reveal ${center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={id} className={`h2 ${eyebrow ? "mt-5" : ""}`}>
        {title}
      </h2>
      {children ? <div className={`mt-5 text-base leading-relaxed text-mist sm:text-lg ${center ? "mx-auto max-w-2xl" : ""}`}>{children}</div> : null}
    </div>
  );
}
