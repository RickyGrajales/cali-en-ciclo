import Conversation from "./conversation";
import { posts, publicationDate, sources, studyIndex, team } from "./research";

export default function Home() {
  return <main id="contenido"><section className="wrap hero" aria-labelledby="hero-title">
    <div className="hero-copy"><p className="eyebrow ruled">Bitácora de investigación ambiental</p>
    <h1 id="hero-title">¿Qué recupera <br/>Cali de lo que <br/><em>desecha?</em></h1>
    <p className="hero-intro">Seguimos la pista a los residuos de Santiago de Cali. Las cifras de 2024 revelan cuánto material vuelve al ciclo y qué falta por investigar.</p>
    <div className="actions"><a className="button" href="/#bitacora">Explorar la bitácora</a><a className="textlink" href="/bitacora/cada-cien-toneladas">Ver resultados</a></div></div>
    <figure className="cover"><img src="/cali-en-ciclo.webp" width="1350" height="900" alt="Ilustración editorial de un fardo de cartón y envases frente a las montañas de Cali." fetchPriority="high"/><figcaption><span>Ilustración editorial</span><span>Santiago de Cali, Colombia</span></figcaption></figure>
  </section>
  <section className="numbers" aria-label="Indicadores de la investigación"><div className="wrap numbers-inner">
  <div className="period"><span className="eyebrow">El estudio en cifras</span><span>Cali, 2024</span></div>
  <div className="metric"><b>649.006 <small>t</small></b><span>Residuos generados</span></div>
  <div className="metric"><b>48.525 <small>t</small></b><span>Aprovechamiento reportado</span></div>
  <div className="metric highlighted"><b>7,48 <small>%</small></b><span>Del total generado</span></div></div></section>
  <section id="bitacora" className="wrap journal"><div className="journal-lead"><p className="eyebrow ruled">Publicaciones del equipo</p><h2>La bitácora</h2>
  <p>De la pregunta inicial a las propuestas para el barrio, en cinco entradas de investigación.</p><p className="byline">Equipo 8 · {publicationDate}</p>
  <details className="index" id="indice"><summary>Índice de la investigación</summary><ol>{studyIndex.map(([name,link])=><li key={name}><a href={link}>{name}</a></li>)}</ol></details>
  </div><div className="post-list">{posts.map(p=><article key={p.slug}><a href={"/bitacora/"+p.slug}><span className="entry-tag">{p.tag}</span><h3>{p.title}</h3><p>{p.summary}</p><span className="read">Leer entrada</span></a></article>)}</div></section>
  <section className="team-area" id="equipo"><div className="wrap editorial-split"><div><p className="eyebrow ruled">Presentación</p><h2>Quiénes<br/><em>investigamos.</em></h2></div>
  <div><p className="lead">Somos el Equipo 8 del grupo B141A de Ingeniería en Sistemas de la Institución Universitaria Antonio José Camacho, en Cali.</p>
  <p>En la asignatura Introducción a la Ingeniería aplicamos el método científico a una pregunta de nuestra ciudad. En este blog compartimos los datos, los cálculos y los límites de lo que pudimos averiguar sobre el aprovechamiento de residuos.</p>
  <div className="names">{team.map(n=><span key={n}>{n}</span>)}</div>
  <p className="byline">Docente · Dircey Soraya Mosquera Cuesta<br/>Facultad de Ingenierías · Cali, 2026</p></div></div></section>
  <section id="bibliografia" className="wrap editorial-split references"><div><p className="eyebrow ruled">Documentos consultados</p><h2>Bibliografía</h2></div>
  <ol>{[sources[1],sources[0],sources[2]].map(s=><li id={s.id} key={s.id}><p>{s.author} ({s.year}). <cite>{s.title}.</cite> {s.publisher}</p><a className="textlink" href={s.url}>Consultar {s.id==="alcaldia" ? "el comunicado" : s.id==="asis" ? "el diagnóstico (PDF)" : "el informe (PDF)"}</a></li>)}</ol></section>
  <Conversation/></main>;
}
