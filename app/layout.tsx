import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:{default:"Cali en ciclo · Bitácora de investigación",template:"%s · Cali en ciclo"},
  description:"Un blog universitario sobre los residuos sólidos de Santiago de Cali y su aprovechamiento en 2024.",
  icons:{icon:"/favicon.svg"},
};
export function Brand() { return <a className="brand" href="/" aria-label="Cali en ciclo, inicio"><span className="brandmark" aria-hidden="true"><i/></span>Cali en ciclo</a>; }
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="es-CO"><body><a className="skip" href="#contenido">Saltar al contenido</a>
  <header className="mast"><div className="wrap mast-inner"><Brand/><nav aria-label="Navegación principal">
  <a href="/#bitacora">Bitácora</a><a href="/bitacora/cada-cien-toneladas#resultados">Resultados</a><a href="/#equipo">Equipo</a><a className="nav-talk" href="/#conversacion">Participar</a>
  </nav></div></header>{children}
  <footer><div className="wrap footer"><Brand/><span>Equipo 8 · Grupo B141A · UNIAJC</span><a href="/#indice">Índice de la investigación</a></div></footer></body></html>;
}
