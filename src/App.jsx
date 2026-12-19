import { useMemo, useState } from 'react'
import './App.css'

const Icon = ({ name, size = 20 }) => {
  const icons = {
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    search: <><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" /></>,
    mic: <><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" /></>,
    home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
    shorts: <><rect x="7" y="3" width="10" height="18" rx="3" /><path d="m10 8 5 4-5 4Z" /></>,
    subscriptions: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="m10 9 5 4-5 4Z" /></>,
    history: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5M12 7v5l3 2" /></>,
    playlist: <><path d="M4 6h10M4 10h10M4 14h7M18 9v10M15 14l3-3 3 3" /></>,
    video: <><rect x="3" y="5" width="14" height="14" rx="2" /><path d="m17 10 4-2v8l-4-2Z" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    thumbs: <><path d="M7 10v10H4V10h3ZM7 10l4-7c2 0 3 2 2 5l-1 2h7a2 2 0 0 1 2 2l-2 7H7" /></>,
    download: <><path d="M12 3v12M7 10l5 5 5-5M5 21h14" /></>,
    explore: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>,
    trending: <><path d="m3 17 6-6 4 4 8-8" /><path d="M15 7h6v6" /></>,
    music: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" /></>,
    help: <><circle cx="12" cy="12" r="9" /><path d="M9.6 9a2.5 2.5 0 1 1 4.4 1.6c-1.2 1.3-2 1.5-2 3M12 17h.01" /></>,
    feedback: <><path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8 8 0 0 1-3-.6L4 20l1.5-4A7 7 0 0 1 4 11.5 7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 7.5Z" /><path d="M8 11h8M8 14h5" /></>,
    share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 10.6 6.8-4.1M8.6 13.4l6.8 4.1" /></>,
    dots: <><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

const videos = [
  { id: 1, title: 'Diseño minimalista: creando espacios que respiran', channel: 'Estudio Nómada', views: '2.4 M vistas', time: 'hace 2 días', duration: '18:42', category: 'Diseño', image: `${import.meta.env.BASE_URL}thumbnails/1.svg`, avatar: 'EN' },
  { id: 2, title: 'La montaña más salvaje de Japón | Viaje en 4K', channel: 'Atlas Viajero', views: '842 mil vistas', time: 'hace 5 días', duration: '24:15', category: 'Viajes', image: `${import.meta.env.BASE_URL}thumbnails/2.svg`, avatar: 'AV' },
  { id: 3, title: 'Cómo construí mi estudio creativo desde cero', channel: 'Luna Creativa', views: '1.1 M vistas', time: 'hace 1 semana', duration: '12:08', category: 'Creatividad', image: `${import.meta.env.BASE_URL}thumbnails/3.svg`, avatar: 'LC' },
  { id: 4, title: 'Recetas rápidas para una semana más saludable', channel: 'Mesa Clara', views: '638 mil vistas', time: 'hace 3 días', duration: '15:33', category: 'Cocina', image: `${import.meta.env.BASE_URL}thumbnails/4.svg`, avatar: 'MC' },
  { id: 5, title: 'Mi rutina matutina con 3 libros esenciales', channel: 'Página a Página', views: '396 mil vistas', time: 'hace 4 días', duration: '09:51', category: 'Libros', image: `${import.meta.env.BASE_URL}thumbnails/5.svg`, avatar: 'PP' },
  { id: 6, title: 'Atardecer en la costa: un corto cinematográfico', channel: 'Frame & Mar', views: '3.2 M vistas', time: 'hace 2 semanas', duration: '06:24', category: 'Cine', image: `${import.meta.env.BASE_URL}thumbnails/6.svg`, avatar: 'FM' },
  { id: 7, title: 'Reimaginar la cocina urbana con objetos cotidianos', channel: 'Forma Casa', views: '521 mil vistas', time: 'hace 1 semana', duration: '20:17', category: 'Diseño', image: `${import.meta.env.BASE_URL}thumbnails/7.svg`, avatar: 'FC' },
  { id: 8, title: 'El sonido de la ciudad antes del amanecer', channel: 'Noche Sonora', views: '1.8 M vistas', time: 'hace 6 días', duration: '31:06', category: 'Música', image: `${import.meta.env.BASE_URL}thumbnails/8.svg`, avatar: 'NS' },
  { id: 9, title: 'Video de Herios #1', channel: 'Herios', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'Herios', image: `${import.meta.env.BASE_URL}thumbnails/9.svg`, avatar: 'HE', videoId: 'YBUaPunaxRM' },
  { id: 10, title: 'Video de Herios #2', channel: 'Herios', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'Herios', image: `${import.meta.env.BASE_URL}thumbnails/10.svg`, avatar: 'HE', videoId: 'J9pAU3Ek0Dc' },
  { id: 11, title: 'Video de Herios #3', channel: 'Herios', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'Herios', image: `${import.meta.env.BASE_URL}thumbnails/11.svg`, avatar: 'HE', videoId: '8zDMWTMwM6A' },
  { id: 12, title: 'Video de MrBeast #1', channel: 'MrBeast', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'MrBeast', image: `${import.meta.env.BASE_URL}thumbnails/12.svg`, avatar: 'MB', videoId: '6C-xmYnZ_Rc' },
  { id: 13, title: 'Video de MrBeast #2', channel: 'MrBeast', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'MrBeast', image: `${import.meta.env.BASE_URL}thumbnails/13.svg`, avatar: 'MB', videoId: 'q6fgVVmdpgY' },
  { id: 14, title: 'Video de MrBeast #3', channel: 'MrBeast', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'MrBeast', image: `${import.meta.env.BASE_URL}thumbnails/14.svg`, avatar: 'MB', videoId: 'hUYP14z7zOQ' },
  { id: 18, title: 'Video de MrBeast #4', channel: 'MrBeast', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'MrBeast', image: `${import.meta.env.BASE_URL}thumbnails/18.svg`, avatar: 'MB', videoId: 'jeSqinfi0tI' },
  { id: 19, title: 'Video de MrBeast #5', channel: 'MrBeast', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'MrBeast', image: `${import.meta.env.BASE_URL}thumbnails/19.svg`, avatar: 'MB', videoId: 'tzkZoR5g_8g' },
  { id: 20, title: 'Video de MrBeast #6', channel: 'MrBeast', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'MrBeast', image: `${import.meta.env.BASE_URL}thumbnails/20.svg`, avatar: 'MB', videoId: 'OJ3h5ox9ZV4' },
  { id: 21, title: 'Video de MrBeast #7', channel: 'MrBeast', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'MrBeast', image: `${import.meta.env.BASE_URL}thumbnails/21.svg`, avatar: 'MB', videoId: 'ry6cPuLWnjU' },
  { id: 22, title: 'Video de MrBeast #8', channel: 'MrBeast', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'MrBeast', image: `${import.meta.env.BASE_URL}thumbnails/22.svg`, avatar: 'MB', videoId: '_LHh3BS9Xx4' },
  { id: 23, title: 'Video de MrBeast #9', channel: 'MrBeast', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'MrBeast', image: `${import.meta.env.BASE_URL}thumbnails/23.svg`, avatar: 'MB', videoId: 'J49kPZiDTno' },
  { id: 24, title: 'Video de MrBeast #10', channel: 'MrBeast', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'MrBeast', image: `${import.meta.env.BASE_URL}thumbnails/24.svg`, avatar: 'MB', videoId: 'dGCdYtk9fHQ' },
  { id: 25, title: 'Video de MrBeast #11', channel: 'MrBeast', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'MrBeast', image: `${import.meta.env.BASE_URL}thumbnails/25.svg`, avatar: 'MB', videoId: '3KTT5gaJoag' },
  { id: 26, title: 'Video de MrBeast #12', channel: 'MrBeast', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'MrBeast', image: `${import.meta.env.BASE_URL}thumbnails/26.svg`, avatar: 'MB', videoId: 'L-aRR9uSaMs' },
  { id: 15, title: 'Video de DANOMC #1', channel: 'DANOMC', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'DANOMC', image: `${import.meta.env.BASE_URL}thumbnails/15.svg`, avatar: 'DM', videoId: '_-IMp1n1k9w' },
  { id: 16, title: 'Video de DANOMC #2', channel: 'DANOMC', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'DANOMC', image: `${import.meta.env.BASE_URL}thumbnails/16.svg`, avatar: 'DM', videoId: '5uP-7j6zAms' },
  { id: 17, title: 'Video de DANOMC #3', channel: 'DANOMC', views: 'Video de YouTube', time: 'Compartido contigo', duration: 'YouTube', category: 'DANOMC', image: `${import.meta.env.BASE_URL}thumbnails/17.svg`, avatar: 'DM', videoId: 'zmo-mIzBzaU' },
]

const categories = ['Todos', 'DANOMC', 'MrBeast', 'Herios', 'Diseño', 'Viajes', 'Cocina', 'Cine', 'Música', 'Creatividad', 'Libros', 'Documentales']

function App() {
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [shareNotice, setShareNotice] = useState('')

  const filteredVideos = useMemo(() => {
    return videos.filter((video) => {
      const matchesCategory = activeCategory === 'Todos' || video.category === activeCategory
      const haystack = `${video.title} ${video.channel} ${video.category}`.toLowerCase()
      return matchesCategory && haystack.includes(search.toLowerCase())
    })
  }, [activeCategory, search])

  const openVideo = (video) => setSelected(video)
  const shareVideo = async (video) => {
    const url = video.videoId
      ? `https://youtu.be/${video.videoId}`
      : `https://www.youtube.com/results?search_query=${encodeURIComponent(`${video.channel} ${video.title}`)}`

    try {
      if (navigator.share) {
        await navigator.share({ title: video.title, text: `Mira este video de ${video.channel}`, url })
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url)
        setShareNotice('Enlace copiado')
      } else {
        window.prompt('Copia el enlace para compartir', url)
      }
    } catch (error) {
      if (error?.name !== 'AbortError') setShareNotice('No se pudo compartir. Inténtalo de nuevo.')
    }
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand-group">
          <button className="icon-button menu-button" onClick={() => setSidebarCollapsed((value) => !value)} aria-label="Abrir menú">
            <Icon name="menu" />
          </button>
          <button className="brand" onClick={() => { setSelected(null); setActiveCategory('Todos') }} aria-label="JYoutubeR inicio">
            <span className="brand-mark"><span /></span>
            <span className="brand-name">JYoutubeR</span>
          </button>
        </div>

        <div className="search-area">
          <div className="search-box">
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar" aria-label="Buscar vídeos" />
            {search && <button className="clear-search" onClick={() => setSearch('')} aria-label="Limpiar búsqueda"><Icon name="close" size={16} /></button>}
          </div>
          <button className="search-button" aria-label="Buscar"><Icon name="search" /></button>
          <button className="mic-button" aria-label="Buscar por voz"><Icon name="mic" /></button>
        </div>

        <div className="top-actions">
          <button className="icon-button" aria-label="Crear"><Icon name="plus" /></button>
          <button className="icon-button notification" aria-label="Notificaciones"><Icon name="bell" /><span /></button>
          <button className="profile" aria-label="Perfil">J</button>
        </div>
      </header>

      <aside className={sidebarCollapsed ? 'sidebar collapsed' : 'sidebar'}>
        <nav>
          <button className="nav-item active"><Icon name="home" /><span>Inicio</span></button>
          <button className="nav-item"><Icon name="shorts" /><span>Shorts</span></button>
          <button className="nav-item"><Icon name="subscriptions" /><span>Suscripciones</span></button>
        </nav>
        <div className="sidebar-divider" />
        <section className="sidebar-section">
          <button className="sidebar-heading">Tú <span>›</span></button>
          <nav>
            <button className="nav-item"><Icon name="history" /><span>Historial</span></button>
            <button className="nav-item"><Icon name="playlist" /><span>Playlists</span></button>
            <button className="nav-item"><Icon name="video" /><span>Tus vídeos</span></button>
            <button className="nav-item"><Icon name="clock" /><span>Ver más tarde</span></button>
            <button className="nav-item"><Icon name="thumbs" /><span>Vídeos que te gustan</span></button>
            <button className="nav-item"><Icon name="download" /><span>Descargas</span></button>
          </nav>
        </section>
        <div className="sidebar-divider" />
        <section className="sidebar-section">
          <h2 className="sidebar-label">Suscripciones</h2>
          <nav>
            {videos.slice(0, 4).map((video) => (
              <button className="nav-item subscription-item" key={video.channel}>
                <span className="subscription-avatar">{video.avatar[0]}</span><span>{video.channel}</span>
              </button>
            ))}
          </nav>
        </section>
        <div className="sidebar-divider" />
        <section className="sidebar-section">
          <h2 className="sidebar-label">Explorar</h2>
          <nav>
            <button className="nav-item"><Icon name="trending" /><span>Tendencias</span></button>
            <button className="nav-item"><Icon name="music" /><span>Música</span></button>
            <button className="nav-item"><Icon name="explore" /><span>Explorar</span></button>
          </nav>
        </section>
        <div className="sidebar-divider" />
        <section className="sidebar-section">
          <nav>
            <button className="nav-item"><Icon name="settings" /><span>Configuración</span></button>
            <button className="nav-item"><Icon name="help" /><span>Ayuda</span></button>
            <button className="nav-item"><Icon name="feedback" /><span>Enviar sugerencias</span></button>
          </nav>
        </section>
      </aside>

      <main className={sidebarCollapsed ? 'content expanded' : 'content'}>
        <div className="category-row">
          {categories.map((category) => (
            <button key={category} className={activeCategory === category ? 'category active' : 'category'} onClick={() => setActiveCategory(category)}>
              {category}
            </button>
          ))}
        </div>

        {filteredVideos.length ? (
          <section className="video-grid" aria-label="Vídeos recomendados">
            {filteredVideos.map((video) => (
              <article className="video-card" key={video.id}>
                <button className="thumbnail-button" onClick={() => openVideo(video)} aria-label={`Reproducir ${video.title}`}>
                  <img src={video.image} alt="" className="thumbnail" />
                  <span className="duration">{video.duration}</span>
                </button>
                <div className="video-info">
                  <div className="channel-avatar">{video.avatar}</div>
                  <div className="video-copy">
                    <h2>{video.title}</h2>
                    <p>{video.channel}</p>
                    <p>{video.views} · {video.time}</p>
                  </div>
                  <button className="card-share" onClick={() => shareVideo(video)} aria-label={`Compartir ${video.title}`} title="Compartir">
                    <Icon name="share" size={18} />
                  </button>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className="empty-state">
            <div className="empty-icon"><Icon name="search" size={28} /></div>
            <h2>No encontramos coincidencias</h2>
            <p>Prueba otra búsqueda o cambia el filtro.</p>
          </div>
        )}
      </main>

      {selected && (
        <div className="player-backdrop" role="dialog" aria-modal="true" aria-label="Reproductor">
          <button className="player-close" onClick={() => setSelected(null)} aria-label="Cerrar reproductor"><Icon name="close" /></button>
          <div className="player">
            <div className="player-screen">
              {selected.videoId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${selected.videoId}?autoplay=1&rel=0`}
                  title={selected.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <>
                  <img src={selected.image} alt="" />
                  <div className="player-overlay">
                    <button className="play-button" aria-label="Reproducir"><span /></button>
                  </div>
                </>
              )}
            </div>
            <div className="player-details">
              <h2>{selected.title}</h2>
              <p>{selected.views} · {selected.time}</p>
              <div className="player-actions">
                <div className="channel-row">
                  <div className="channel-avatar">{selected.avatar}</div>
                  <strong>{selected.channel}</strong>
                </div>
                <button className="share-action" onClick={() => shareVideo(selected)}>
                  <Icon name="share" size={17} /> Compartir
                </button>
              </div>
              {selected.videoId && <a className="youtube-link" href={`https://youtu.be/${selected.videoId}`} target="_blank" rel="noreferrer">Abrir en YouTube</a>}
            </div>
          </div>
        </div>
      )}
      {shareNotice && <div className="share-notice" role="status">{shareNotice}</div>}
    </div>
  )
}

export default App
