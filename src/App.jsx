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
    </div>
  )
}
