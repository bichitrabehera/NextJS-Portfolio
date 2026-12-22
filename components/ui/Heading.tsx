type HeadingProps = {
  heading: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
};

export default function Heading({
  heading,
  as: Tag = "h2",
  className = "",
}: HeadingProps) {
  return (
    <div className="py-2">

      <Tag className={`text-xl font-normal ${className} lowercase flex items-center gap-1`}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path></svg>
        <span aria-hidden="true" className="text-foreground/50"></span>{" "}
        {heading}
      </Tag>
    </div>
  );
}
