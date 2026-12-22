function Home() {
  return (
    <section id="home" className="mx-auto flex-col pt-24 md:flex-row">
      <div className="text-foreground/60 space-y-2 text-justify lowercase">
      <h3 className="text-foreground">Hey i'm Bichitra Behera</h3>
        <p>
          I build <span className="text-foreground">software</span>,
          experiment with <span className="text-foreground">AI</span>, and turn
          ideas into things that work.
        </p>

        <p>
          Curious about <span className="text-foreground">quantum computing</span>,
          <span className="text-foreground"> embedded systems</span>, and
          <span className="text-foreground"> space</span>.
        </p>

        <p>
          Grab a copy of my{" "}
          <a
            href="/bichitra_behera_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:text-foreground/50 inline-flex items-center gap-1 underline underline-offset-4"
          >
            Resume
          </a>
        </p>
      </div>
    </section>
  );
}

export default Home;
