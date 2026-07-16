export default function Footer() {
  return (
    <footer role="contentinfo" className="border-t border-border py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          {/* Left */}
          <div>
            <p className="font-serif text-2xl md:text-3xl text-text-primary leading-[1.15] mb-3">
              Prem Dangar
            </p>
            <p className="text-[11px] tracking-[0.2em] uppercase text-text-muted font-sans">
              Filmmaker · Visual Artist · Storyteller
            </p>
          </div>

          {/* Right */}
          <div className="text-right">
            <p className="text-[11px] tracking-[0.15em] text-text-muted font-sans">
              © {new Date().getFullYear()} Prem Dangar
            </p>
            <p className="text-[10px] tracking-[0.12em] text-text-muted/60 font-sans mt-2">
              All rights reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
