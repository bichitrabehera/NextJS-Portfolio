
import Heading from "../ui/Heading";

const socials = [
    { name: "GitHub", href: "https://github.com/bichitrabehera" },
    { name: "X", href: "https://x.com/bichitradotdev" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/bichitrabehera" },
    { name: "bichitrabehera.345@gmail.com", href: "mailto:bichitrabehera.345@gmail.com" },
];

const Socials = () => {
    return (
        <section className="flex flex-col gap-3 pt-12">
            <Heading heading="Socials" />

            <div className="flex flex-wrap gap-4">
                {socials.map(({ name, href }) => (
                    <a
                        key={name}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground lowercase transition-colors hover:text-foreground/50"
                    >
                        {name}
                    </a>
                ))}
            </div>
        </section>
    );
};

export default Socials;
