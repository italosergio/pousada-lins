import { useEffect, useRef, useState } from 'react'
import { pousada, comodidades, galeria } from './data/pousada.js'

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal') || []
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.15 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  return ref
}

export default function App() {
  const ref = useReveal()
  const [menu, setMenu] = useState(false)
  const [foto, setFoto] = useState(null)
  const [form, setForm] = useState({ nome: '', chegada: '', saida: '', hospedes: '2', tipo: 'Casal' })
  const enviar = () => {
    const msg = `Olá, Pousada Lins! Sou ${form.nome || '—'}. Quero consultar disponibilidade: chegada ${form.chegada || 'a definir'}, saída ${form.saida || 'a definir'}, ${form.hospedes} hóspede(s), acomodação ${form.tipo}.`
    window.open('https://wa.me/5598991118716?text=' + encodeURIComponent(msg), '_blank')
  }
  return (
    <div ref={ref}>
      <header className="topo">
        <a className="marca" href="#inicio"><img src="/images/logo-pousada-lins.webp" alt="Logo Pousada Lins" /></a>
        <nav className={menu ? 'aberto' : ''}>
          <a href="#sobre" onClick={() => setMenu(false)}>A pousada</a>
          <a href="#acomodacoes" onClick={() => setMenu(false)}>Acomodações</a>
          <a href="#galeria" onClick={() => setMenu(false)}>Galeria</a>
          <a href="#localizacao" onClick={() => setMenu(false)}>Localização</a>
          <a className="btn btn-mini" href={pousada.whatsapp} target="_blank" rel="noreferrer">Reservar</a>
        </nav>
        <button className="burger" aria-label="Menu" onClick={() => setMenu(!menu)}><span /><span /><span /></button>
      </header>

      <section className="hero" id="inicio">
        <img className="hero-bg" src="/images/piscina.webp" alt="Piscina da Pousada Lins em Barreirinhas" />
        <div className="hero-veu" />
        <div className="hero-conteudo">
          <p className="kicker">Barreirinhas · Lençóis Maranhenses · há 32 anos</p>
          <h1>Sua parada nos <em>Lençóis</em> começa aqui</h1>
          <p className="hero-texto">No centro de Barreirinhas, a poucos minutos das dunas, das lagoas e do Rio Preguiças. Piscina, café da manhã regional e o acolhimento de quem recebe há três décadas.</p>
          <div className="hero-botoes">
            <a className="btn" href={pousada.whatsapp} target="_blank" rel="noreferrer">Reservar pelo WhatsApp</a>
            <a className="btn btn-claro" href="#acomodacoes">Conhecer a pousada</a>
          </div>
        </div>
      </section>

      <section className="faixa">
        <div><strong>32 anos</strong><span>recebendo você</span></div>
        <div><strong>Centro</strong><span>perto da orla e do cais</span></div>
        <div><strong>Piscina</strong><span>para relaxar pós-dunas</span></div>
        <div><strong>Café regional</strong><span>mesa farta toda manhã</span></div>
      </section>

      <section className="secao" id="sobre">
        <div className="grade-2">
          <div className="reveal">
            <p className="kicker escuro">A pousada</p>
            <h2>Tradição de família na porta dos Lençóis</h2>
            <p>Há 32 anos a Pousada Lins recebe viajantes em Barreirinhas, a cidade-base para explorar o Parque Nacional dos Lençóis Maranhenses. Aqui o tempo desacelera: brisa nas cortinas, café sem pressa e o descanso que o dia de dunas e lagoas pede.</p>
            <p>Estamos na Av. Joaquim Soeiro de Carvalho, no centro — perto da orla do Rio Preguiças, do cais e de tudo que você precisa, sem abrir mão da tranquilidade.</p>
            <a className="link-seta" href={pousada.instagram} target="_blank" rel="noreferrer">Ver no Instagram @pousadalins →</a>
          </div>
          <figure className="foto reveal"><img src="/images/area-comum.webp" alt="Área de convivência da Pousada Lins" /></figure>
        </div>
      </section>

      <section className="secao fundo-areia" id="acomodacoes">
        <p className="kicker escuro centro">Acomodações &amp; comodidades</p>
        <h2 className="centro">Conforto simples, do jeito que a viagem pede</h2>
        <div className="grade-2">
          <figure className="foto reveal"><img src="/images/quarto.webp" alt="Quarto da Pousada Lins" /></figure>
          <div className="reveal">
            <p>Quartos aconchegantes para casais, famílias e grupos que vêm viver os Lençóis — com o descanso garantido depois de um dia de lagoas, barco e pôr do sol.</p>
            <p>Consulte disponibilidade, configurações de quarto e valores direto no nosso WhatsApp: atendimento da própria pousada, sem intermediários.</p>
            <a className="btn" href={pousada.whatsapp} target="_blank" rel="noreferrer">Consultar disponibilidade</a>
          </div>
        </div>
        <div className="cards">
          {comodidades.map(c => (
            <article className="card reveal" key={c.titulo}><h3>{c.titulo}</h3><p>{c.texto}</p></article>
          ))}
        </div>
      </section>

      <section className="secao cafe">
        <div className="grade-2 invertida">
          <div className="reveal">
            <p className="kicker">Café da manhã</p>
            <h2>Bom dia começa com mesa farta</h2>
            <p>Pão quentinho, bolo caseiro, frutas fresquinhas, sucos naturais, ovos mexidos e aquele cafezinho que abraça — energia renovada antes de mais um dia de aventuras nos Lençóis.</p>
          </div>
          <figure className="foto reveal"><img src="/images/cafe-da-manha.webp" alt="Salão de café da manhã da Pousada Lins" /></figure>
        </div>
      </section>
    </div>
  )
}
