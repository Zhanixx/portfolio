import { useEffect, useState } from 'react';
import MetallicPaint from './reactbits/MetallicPaint/MetallicPaint';
import TextPressure from './reactbits/TextPressure/TextPressure';
import RotatingText from './reactbits/RotatingText/RotatingText';
import PillNav from './reactbits/PillNav/PillNav';
import StarBorder from './reactbits/StarBorder/StarBorder';
import Carousel from './reactbits/Carousel/Carousel';
import TiltedCard from './reactbits/TiltedCard/TiltedCard';
import ScrollReveal from './reactbits/ScrollReveal/ScrollReveal';
import CountUp from './reactbits/CountUp/CountUp';
import LogoLoop from './reactbits/LogoLoop/LogoLoop';
import FlowingMenu from './reactbits/FlowingMenu/FlowingMenu';
import { contatos, formacao, frentes, intro, linguagens, metarh, tecnologias, zhxflow } from './conteudo';

const secoes = [
  { label: 'MetaRH', href: '#metarh' },
  { label: 'ZHX Flow', href: '#zhxflow' },
  { label: 'Linguagens', href: '#linguagens' },
  { label: 'Contato', href: '#contato' }
];

function useSecaoAtual() {
  const [atual, setAtual] = useState('');
  useEffect(() => {
    const ver = new IntersectionObserver(
      entradas => entradas.forEach(e => e.isIntersecting && setAtual(e.target.id === 'topo' ? '' : `#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    document.querySelectorAll('header[id], section[id]').forEach(el => ver.observe(el));
    return () => ver.disconnect();
  }, []);
  return atual;
}

function Botao({ href, fundo, texto, brilho, children }: { href: string; fundo: string; texto: string; brilho: string; children: string }) {
  return (
    <StarBorder as="a" href={href} target="_blank" rel="noreferrer" className="botao"
      backgroundColor={fundo} textColor={texto} color={brilho} trailColor={brilho} borderColor="transparent" radius={999}>
      {children}
    </StarBorder>
  );
}

export default function App() {
  const atual = useSecaoAtual();
  const [tela, setTela] = useState(0);

  return (
    <>
      <div className="nav">
        <PillNav logo={`${import.meta.env.BASE_URL}favicon.svg`} logoAlt="Voltar ao topo" logoHref="#topo" items={secoes}
          activeHref={atual} theme="light" layout="joined" surface="solid" hoverEffect="glide" indicator="pill"
          barColor="#f4f5f6" textColor="#161616" highlightColor="#161616" highlightTextColor="#f4f5f6" ariaLabel="Seções" />
      </div>

      <header id="topo" className="hero">
        <div className="hero-z" aria-hidden="true">
          <MetallicPaint imageSrc={`${import.meta.env.BASE_URL}z.svg`} lightMode backgroundColor="transparent" speed={0.35} scale={1} />
        </div>
        <div className="hero-texto">
          <RotatingText texts={frentes} mainClassName="frentes" rotationInterval={3200} splitBy="words" staggerDuration={0.05} />
          <p>{intro}</p>
          <p>{formacao}</p>
        </div>
        <h1 className="nome" aria-label="Gustavo">
          <TextPressure text="Gustavo" fontFamily="Anybody Variable" fontUrl="" italic={false} textColor="#161616" minFontSize={48} />
        </h1>
      </header>

      <main>
        <section id="metarh" className="projeto metarh">
          <div className="projeto-topo">
            <h2>MetaRH</h2>
            <div className="projeto-texto">
              <p>{metarh.resumo}</p>
              <div className="acoes">
                <Botao href={metarh.demo} fundo="#ffffff" texto="#00424c" brilho="#74dcc4">Testar a demonstração</Botao>
                <a href={metarh.repo} target="_blank" rel="noreferrer">Ver todas as telas</a>
              </div>
            </div>
          </div>
          <div className="metarh-telas">
            <div>
              <Carousel items={metarh.telas.map(t => ({ image: t.image, alt: `MetaRH: ${t.nome}` }))} baseWidth="100%"
                aspectRatio={1.6} frame={false} effect="slide" indicator="bars" arrows loop radius={14} theme="dark" onChange={setTela} />
              <p className="legenda" aria-live="polite"><strong>{metarh.telas[tela].nome}</strong> {metarh.telas[tela].texto}</p>
            </div>
            <figure>
              <div className="tela-celular"><TiltedCard imageSrc={metarh.celular} altText="Marcação de ponto do MetaRH no celular" containerWidth="100%"
                containerHeight="100%" imageWidth="100%" imageHeight="100%" radius={28} rotateAmplitude={9} scaleOnHover={1.02} showTooltip={false} /></div>
              <figcaption>O ponto é marcado pelo celular, com a hora do servidor.</figcaption>
            </figure>
          </div>
          <div className="frase">
            <ScrollReveal baseRotation={0} baseOpacity={0.25} enableBlur={false}>{metarh.acesso}</ScrollReveal>
          </div>
          <p className="feito">Feito com {metarh.feito}. As telas usam dados de exemplo.</p>
        </section>

        <section id="zhxflow" className="projeto zhx">
          <div className="zhx-grade">
            <div className="projeto-texto">
              <h2>ZHX Flow</h2>
              <p>{zhxflow.resumo}</p>
              <p>{zhxflow.estado}</p>
              <div className="acoes">
                <Botao href={zhxflow.baixar} fundo="#0fc7ac" texto="#04211d" brilho="#ffffff">Baixar a versão mais recente</Botao>
                <a href={zhxflow.repo} target="_blank" rel="noreferrer">Ver no GitHub</a>
              </div>
              <p className="feito">Feito com {zhxflow.feito}. A tela usa dados de exemplo.</p>
            </div>
            <div className="tela-pc"><TiltedCard imageSrc={zhxflow.tela} altText="Tela inicial do ZHX Flow, com a saúde do PC, os ganhos medidos e os maiores gargalos"
              containerWidth="100%" containerHeight="100%" imageWidth="100%" imageHeight="100%" radius={14} rotateAmplitude={6} scaleOnHover={1.02} showTooltip={false} /></div>
          </div>
        </section>

        <section id="linguagens" className="linguagens">
          <h2>No que eu escrevo</h2>
          <p className="linguagens-nota">Parte de cada linguagem no código dos meus repositórios, incluindo os privados. Medido em dezembro de 2026.</p>
          <ul>
            {linguagens.map(l => {
              const peso = Math.sqrt(l.parte / 64.1);
              return (
                <li key={l.nome} style={{ '--peso': peso } as React.CSSProperties}>
                  <span className="lingua">{l.nome}</span>
                  <span className="parte">
                    <CountUp to={l.parte} decimals={1} separator="." duration={1.2} />%
                  </span>
                </li>
              );
            })}
          </ul>
          <LogoLoop logos={tecnologias.map(t => ({ node: <span className="tec">{t}</span>, title: t }))} speed={50} gap={56} logoHeight={30}
            fadeOut fadeOutColor="#d3d6d9" ariaLabel="Tecnologias que uso" />
        </section>

        <section id="contato" className="contato">
          <h2>Onde me encontrar</h2>
          <div className="menu"><FlowingMenu items={contatos} textColor="#f4f5f6" bgColor="#161616" marqueeBgColor="#d3d6d9" marqueeTextColor="#161616"
            borderColor="#3a3d40" align="left" ariaLabel="Contato e links" /></div>
          <p className="rodape">© 2026 Gustavo Fernandes. Interface feita com <a href="https://reactbits.dev" target="_blank" rel="noreferrer">React Bits</a>.</p>
        </section>
      </main>
    </>
  );
}
