export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
        <a href="#" className="text-[15px] font-semibold tracking-tight">
          WebEn<span className="text-gradient">1</span>Click
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[13px] font-light text-muted-foreground">
          <a href="#porque" className="transition-colors hover:text-foreground">Por qué</a>
          <a href="#portfolio" className="transition-colors hover:text-foreground">Portfolio</a>
          <a href="#tarifas" className="transition-colors hover:text-foreground">Tarifas</a>
          <a href="mailto:hola@weben1click.com" className="transition-colors hover:text-foreground">Contacto</a>
          <a href="#" className="transition-colors hover:text-foreground">Política de privacidad</a>
        </nav>

        <div className="flex items-center gap-4 text-[13px] font-light text-muted-foreground">
          <a href="#" aria-label="Instagram" className="transition-colors hover:text-foreground">Instagram</a>
          <a href="#" aria-label="LinkedIn" className="transition-colors hover:text-foreground">LinkedIn</a>
        </div>
      </div>
      <p className="mt-10 text-center text-[12px] font-light text-muted-foreground/50">
        © {new Date().getFullYear()} WebEn1Click. Todos los derechos reservados.
      </p>
    </footer>
  );
}
