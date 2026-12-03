import { notFound } from "next/navigation";
import { posts, sources, publicationDate } from "../../research";
import { PostBody } from "../../body-content";

type Props = { params:Promise<{slug:string}> };
export async function generateMetadata({params}:Props) {
  const {slug} = await params; const post = posts.find(p=>p.slug===slug);
  return post ? {title:post.title,description:post.summary} : {};
}
export default async function Article({params}:Props) {
  const {slug} = await params; const idx=posts.findIndex(p=>p.slug===slug);
  if(idx<0) notFound();
  const post=posts[idx];const next=posts[idx+1];
  return <main id="contenido" className="wrap article-page"><nav className="crumb" aria-label="Ruta de navegación"><a href="/#bitacora">Bitácora</a><span>/</span>{post.tag}</nav>
  <header className="article-top"><p className="eyebrow ruled">{post.tag}</p><h1>{post.title}</h1><p className="article-intro">{post.intro}</p>
  <p className="byline">Equipo 8 · <time dateTime="2026-11-26">{publicationDate}</time></p></header>
  <div className="article-layout"><div className="prose"><PostBody slug={slug}/>
  <div className="reflection"><p className="eyebrow">Reflexión del equipo</p><p>{post.reflection}</p></div>
  <h2>Referencias de esta entrada</h2><ul className="article-refs">{post.refs.map(i=><li key={sources[i].id}>{sources[i].short}. <a href={sources[i].url}>{sources[i].title}</a>.</li>)}<li>Equipo 8, grupo B141A (2026). <cite>Aplicación del método científico al manejo y aprovechamiento de residuos sólidos en Santiago de Cali</cite>. Trabajo de Introducción a la Ingeniería, UNIAJC.</li></ul>
  <div className="post-end">{next ? <><span className="eyebrow">Siguiente entrada</span><a href={"/bitacora/"+next.slug}>{next.title}</a></> : <><span className="eyebrow">Espacio de interacción</span><a href="/#conversacion">Compartir una pregunta o propuesta</a></>}</div></div>
  <aside className="article-aside"><h2>En esta bitácora</h2><nav aria-label="Entradas de la bitácora">{posts.map(p=><a key={p.slug} aria-current={p.slug===slug?"page":undefined} href={"/bitacora/"+p.slug}>{p.title}</a>)}</nav><a className="textlink" href="/#conversacion">Comentar el estudio</a></aside></div></main>;
}
