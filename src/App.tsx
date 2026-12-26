import React, { useState } from 'react';
import { SHOWCASE_APPS, ShowcaseApp } from './data/apps';
import {
  RadioTower,
  Disc,
  Guitar,
  Users,
  Play,
  ExternalLink,
  ArrowLeft,
  ShieldCheck,
  Cpu,
  Hand,
  Sparkles,
  Camera,
  CheckCircle2,
} from 'lucide-react';

const AppIcon: React.FC<{ id: ShowcaseApp['id']; className?: string }> = ({ id, className }) => {
  switch (id) {
    case 'theremin':
      return <RadioTower className={className} />;
    case 'airdrum':
      return <Disc className={className} />;
    case 'aerostrings':
      return <Guitar className={className} />;
    case 'handvoice':
      return <Users className={className} />;
  }
};

export const App: React.FC = () => {
  const [activeApp, setActiveApp] = useState<ShowcaseApp | null>(null);

  return (
    <div className="min-h-screen bg-[#050508] text-slate-100 cyber-grid-bg relative overflow-x-hidden">
      {/* Ambient Radial Glows (Strictly Approved Palette: Navy + Cyan + Subtle Orange) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] rounded-full bg-[#0D2560]/30 blur-[140px]" />
        <div className="absolute top-1/3 -right-32 w-[480px] h-[480px] rounded-full bg-[#00f2ff]/10 blur-[140px]" />
        <div className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full bg-[#EF3800]/10 blur-[140px]" />
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-30 border-b border-cyan-500/15 bg-[#050508]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-[#0D2560] border border-[#00f2ff]/50 flex items-center justify-center shadow-[0_0_15px_rgba(0,242,255,0.3)]">
              <Sparkles className="w-5 h-5 text-[#00f2ff]" />
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-wide text-white">
                AERO<span className="text-[#00f2ff]">STUDIO</span>
              </span>
              <span className="hidden sm:inline-block ml-2 text-[11px] font-mono text-slate-400 border-l border-slate-700 pl-2">
                AR & ASSISTIVE SUITE
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6 text-sm text-slate-300">
            <a href="#experiencias" className="hover:text-[#00f2ff] transition">
              Experiencias (4)
            </a>
            <a href="#tecnologia" className="hover:text-[#00f2ff] transition">
              Tecnología & Privacidad
            </a>
          </nav>

          <a
            href="#experiencias"
            className="px-4 py-2 rounded-xl bg-[#0D2560] hover:bg-[#1c4294] border border-[#00f2ff]/40 text-xs font-mono text-[#00f2ff] transition"
          >
            PROBAR AHORA
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 md:pt-20 md:pb-16 text-center">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#0D2560]/60 border border-[#00f2ff]/30 text-xs font-mono text-[#00f2ff] mb-6">
          <Camera className="w-3.5 h-3.5" />
          <span>100% EN TU NAVEGADOR • SIN INSTALACIÓN • SOLO TU CÁMARA</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.1] mb-6">
          Música Espacial y Comunicación{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] via-sky-300 to-[#f59e0b]">
            Con Solo Mover Tus Manos
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-9 leading-relaxed">
          Cuatro aplicaciones independientes impulsadas por visión computacional en tiempo real y síntesis de audio Web. Elige una experiencia y pruébala con un solo clic.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#experiencias"
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-[#00f2ff] text-[#050508] font-bold text-sm hover:bg-cyan-300 transition shadow-[0_0_30px_rgba(0,242,255,0.35)] flex items-center justify-center space-x-2"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Explorar las 4 Experiencias</span>
          </a>
          <button
            onClick={() => setActiveApp(SHOWCASE_APPS[3])}
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-[#0D2560]/70 hover:bg-[#0D2560] text-emerald-300 border border-emerald-400/40 font-semibold text-sm transition flex items-center justify-center space-x-2"
          >
            <Users className="w-4 h-4" />
            <span>Abrir Comunicador AAC</span>
          </button>
        </div>
      </section>

      {/* 4 Apps Grid */}
      <section id="experiencias" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#00f2ff]">
              // SUITE INTERACTIVA
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              Elige una versión para probar al instante
            </h2>
          </div>
          <p className="text-xs font-mono text-slate-400">
            Compatible con Mac, Windows, iPad y iPhone (incluye modo ratón/táctil)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SHOWCASE_APPS.map((app) => (
            <article
              key={app.id}
              className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center space-x-3.5">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center border"
                      style={{
                        backgroundColor: `${app.accentHex}18`,
                        borderColor: `${app.accentHex}55`,
                        color: app.accentHex,
                      }}
                    >
                      <AppIcon id={app.id} className="w-6 h-6" />
                    </div>
                    <div>
                      <span
                        className={`inline-block text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border mb-1 ${app.badgeClass}`}
                      >
                        {app.category}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {app.name}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-xs font-mono text-slate-400 mb-2">{app.tagline}</p>
                <p className="text-sm text-slate-200 leading-relaxed mb-5">{app.description}</p>

                <ul className="space-y-2 mb-5">
                  {app.highlights.map((item) => (
                    <li key={item} className="flex items-center space-x-2 text-xs text-slate-300">
                      <CheckCircle2
                        className="w-4 h-4 flex-shrink-0"
                        style={{ color: app.accentHex }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-800/80 space-y-3">
                <p className="text-[11px] font-mono text-slate-400">{app.controlsHint}</p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveApp(app)}
                    className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center space-x-2 transition ${app.buttonClass}`}
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Probar Ahora</span>
                  </button>
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition"
                    title="Abrir en nueva pestaña"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Technology & Privacy Section */}
      <section id="tecnologia" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="glass-card rounded-2xl p-6">
            <Cpu className="w-7 h-7 text-[#00f2ff] mb-3" />
            <h3 className="font-display font-bold text-lg text-white mb-2">
              Motor de Visión MediaPipe
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Detección de 21 puntos clave por mano a 60 FPS directamente en WebAssembly/WebGL sin servidores externos.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <Hand className="w-7 h-7 text-[#f59e0b] mb-3" />
            <h3 className="font-display font-bold text-lg text-white mb-2">
              Síntesis Web Audio & TTS
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Cero muestras pesadas: cada nota de theremin, batería, guitarra, bajo o violín se sintetiza en tiempo real con latencia mínima.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <ShieldCheck className="w-7 h-7 text-[#22c55e] mb-3" />
            <h3 className="font-display font-bold text-lg text-white mb-2">
              100% Privado en tu Dispositivo
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              El video de tu cámara nunca se graba ni se envía a la nube. Todo el procesamiento ocurre localmente en tu navegador.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 py-8 text-center text-xs font-mono text-slate-500">
        <p>AEROSTUDIO AR • SUITE DE INSTRUMENTOS ESPACIALES & ACCESIBILIDAD • 2026</p>
      </footer>

      {/* Fullscreen Immersive Launcher Modal */}
      {activeApp && (
        <div className="fixed inset-0 z-50 bg-[#050508] flex flex-col">
          <div className="h-14 px-4 bg-[#050508]/95 border-b border-cyan-500/20 flex items-center justify-between">
            <button
              onClick={() => setActiveApp(null)}
              className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200 flex items-center space-x-2 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver al Portal</span>
            </button>

            <div className="flex items-center space-x-2">
              <span className="font-display font-bold text-sm text-white">{activeApp.name}</span>
              <span className="hidden sm:inline text-xs font-mono text-slate-400">
                — {activeApp.tagline}
              </span>
            </div>

            <a
              href={activeApp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-xl bg-[#0D2560] hover:bg-[#1c4294] border border-[#00f2ff]/40 text-xs font-mono text-[#00f2ff] flex items-center space-x-1.5 transition"
            >
              <span>Nueva Pestaña</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <iframe
            src={activeApp.url}
            title={activeApp.name}
            allow="camera; microphone; autoplay; fullscreen"
            className="w-full flex-1 border-0 bg-[#050508]"
          />
        </div>
      )}
    </div>
  );
};

export default App;
