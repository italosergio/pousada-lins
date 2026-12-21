import { useEffect, useRef, useState } from 'react'
import { pousada, comodidades, galeria, agencia, passeios } from './data/pousada.js'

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
  const [rolou, setRolou] = useState(false)
  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])
  const [foto, setFoto] = useState(null)
  const [form, setForm] = useState({ nome: '', chegada: '', saida: '', hospedes: '2', tipo: 'Casal' })
  const enviar = () => {
    const msg = `Olá, Pousada Lins! Sou ${form.nome || '—'}. Quero consultar disponibilidade: chegada ${form.chegada || 'a definir'}, saída ${form.saida || 'a definir'}, ${form.hospedes} hóspede(s), acomodação ${form.tipo}.`
    window.open('https://wa.me/5598991118716?text=' + encodeURIComponent(msg), '_blank')
  }
  return (
    <div ref={ref}>
      <header className={`topo${rolou || menu ? ' rolou' : ''}`}>
        <a className="marca" href="#inicio"><img src="/images/logo-pousada-lins-hd.webp" alt="Logo Pousada Lins" /></a>
        <nav className={menu ? 'aberto' : ''}>
          <a href="#sobre" onClick={() => setMenu(false)}>A pousada</a>
          <a href="#acomodacoes" onClick={() => setMenu(false)}>Acomodações</a>
          <a href="#passeios" onClick={() => setMenu(false)}>Passeios</a>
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

      <section className="secao fundo-areia" id="passeios">
        <div className="agencia-cabeca reveal">
          <img className="agencia-logo" src="/images/logo-lins-eco-lencois.webp" alt="Logo Lins Eco Lençóis — passeios, transfers e experiências" />
          <div>
            <p className="kicker escuro">Nossa agência de passeios</p>
            <h2>Hospede-se e viva os Lençóis com a Lins Eco Lençóis</h2>
            <p>Passeios e transfers nos Lençóis Maranhenses com quem recebe você há 32 anos em Barreirinhas. Você sonha a viagem, a gente cuida de cada detalhe — da lagoa ao pôr do sol.</p>
            <div className="hero-botoes">
              <a className="btn" href={agencia.whatsapp} target="_blank" rel="noreferrer">Reservar passeio no WhatsApp</a>
              <a className="link-seta" href={agencia.site} target="_blank" rel="noreferrer">Conhecer o site da agência →</a>
              <a className="link-seta" href={agencia.instagram} target="_blank" rel="noreferrer">Ver no Instagram {agencia.instagramHandle} →</a>
            </div>
          </div>
        </div>
        <div className="passeios-grade">
          {passeios.map(p => (
            <article className="passeio-card reveal" key={p.titulo}>
              <img src={p.img} alt={p.alt} loading="lazy" />
              <div><h3>{p.titulo}</h3><p>{p.texto}</p>
              <a href={'https://wa.me/5598991118716?text=' + encodeURIComponent(`Olá, Lins Eco Lençóis! Quero informações sobre o passeio: ${p.titulo}.`)} target="_blank" rel="noreferrer">Consultar no WhatsApp →</a></div>
            </article>
          ))}
        </div>
        <p className="nota agencia-nota">Monte seu roteiro completo — hospedagem + passeios + transfers — falando com a gente no WhatsApp {pousada.whatsappDisplay}.</p>
      </section>

      <section className="secao" id="galeria">
        <p className="kicker escuro centro">Galeria</p>
        <h2 className="centro">A pousada e o paraíso ao redor</h2>
        <div className="galeria">
          {galeria.map(g => (
            <button key={g.src} className="gal-item reveal" onClick={() => setFoto(g)}>
              <img src={g.src} alt={g.alt} loading="lazy" /><span>{g.legenda}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="secao fundo-azul" id="localizacao">
        <div className="grade-2 grade-localizacao">
          <div className="reveal">
            <p className="kicker">Localização</p>
            <h2>No coração de Barreirinhas</h2>
            <p>{pousada.endereco}. Perto da orla, do cais do Rio Preguiças e do ponto de partida dos passeios para as lagoas dos Lençóis.</p>
            <ul className="lista">
              <li>Orla e cais do Rio Preguiças — poucos minutos</li>
              <li>Passeios para Lagoa Azul e Lagoa Bonita saindo da cidade</li>
              <li>Restaurantes, mercados e agências no entorno</li>
            </ul>
            <a className="btn btn-claro" href="https://www.google.com/maps/search/?api=1&query=Pousada+Lins+Av.+Joaquim+Soeiro+de+Carvalho+550+Barreirinhas+MA" target="_blank" rel="noreferrer">Abrir no mapa</a>
          </div>
          <figure className="foto foto-panoramica reveal"><img src="/images/orla-barreirinhas-drone.webp" alt="Vista panorâmica de drone da orla de Barreirinhas e do Rio Preguiças" loading="lazy" /></figure>
        </div>
      </section>

      <section className="secao" id="reservar">
        <p className="kicker escuro centro">Reserva direta</p>
        <h2 className="centro">Monte sua consulta em segundos</h2>
        <div className="reserva reveal">
          <label>Seu nome<input value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} placeholder="Como podemos te chamar?" /></label>
          <label>Chegada<input type="date" value={form.chegada} onChange={e => setForm({ ...form, chegada: e.target.value })} /></label>
          <label>Saída<input type="date" value={form.saida} onChange={e => setForm({ ...form, saida: e.target.value })} /></label>
          <label>Hóspedes<select value={form.hospedes} onChange={e => setForm({ ...form, hospedes: e.target.value })}>{[1,2,3,4,5,6].map(n => <option key={n}>{n}</option>)}</select></label>
          <label>Acomodação<select value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })}><option>Casal</option><option>Família</option><option>Grupo</option><option>Individual</option></select></label>
          <button className="btn btn-grande" onClick={enviar}>Enviar consulta no WhatsApp</button>
          <p className="nota">Ou ligue: <a href={pousada.telefone}>{pousada.telefoneDisplay}</a> · WhatsApp {pousada.whatsappDisplay}</p>
        </div>
      </section>

      <footer>
        <img src="/images/logo-pousada-lins-hd.webp" alt="Pousada Lins" />
        <p>{pousada.endereco}</p>
        <p>WhatsApp <a href={pousada.whatsapp} target="_blank" rel="noreferrer">{pousada.whatsappDisplay}</a> · Telefone <a href={pousada.telefone}>{pousada.telefoneDisplay}</a> · <a href={pousada.instagram} target="_blank" rel="noreferrer">@pousadalins</a></p>
        <p className="mini">Pousada Lins — há 32 anos recebendo você nos Lençóis Maranhenses.</p>
      </footer>

      <a className="whats-flutuante" href={pousada.whatsapp} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp">
        <svg viewBox="0 0 32 32" width="30" height="30" fill="#fff"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.4 7L5 29l7.3-1.9c1.2.6 2.4.9 3.7.9 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm5.9 16.9c-.3.8-1.5 1.5-2.1 1.6-.5.1-1.2.2-3.8-.8-3.2-1.3-5.3-4.6-5.5-4.8-.2-.2-1.3-1.7-1.3-3.3s.8-2.3 1.1-2.7c.3-.3.6-.4.9-.4h.6c.2 0 .5-.1.7.6l1 2.4c.1.2.1.4 0 .6l-.4.6-.5.6c-.1.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.2 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.5z"/></svg>
      </a>

      {foto && (
        <div className="lightbox" onClick={() => setFoto(null)}>
          <img src={foto.src} alt={foto.alt} /><p>{foto.legenda}</p>
          <button aria-label="Fechar">×</button>
        </div>
      )}
    </div>
  )
}
