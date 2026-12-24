import Link from "next/link";

export default function NotFound() {
  return <main className="page-hero" lang="es"><div className="shell"><h1>Esta página no existe</h1><p className="page-hero__intro">Puede que el enlace haya cambiado. Vuelve al inicio o mira los proyectos.</p><div className="hero__actions"><Link className="button button--primary" href="/">Volver al inicio</Link><Link className="button button--ghost" href="/proyectos/">Ver proyectos</Link></div></div></main>;
}
