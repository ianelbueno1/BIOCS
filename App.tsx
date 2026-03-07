import React from 'react';
import { Target, TimerReset, BrainCircuit, Crosshair, CheckCircle2, PlayCircle, ArrowRight } from 'lucide-react';

const painPoints = [
  'Pegas bien en workshop pero fallas en match real.',
  'No sabes por qué un día tienes aim top y al siguiente desaparece.',
  'Te tilteas rápido y tu toma de decisiones se derrumba en rondas clave.',
];

const pillars = [
  {
    title: 'Mecánica consciente',
    description: 'Rutinas cortas para convertir tu puntería en memoria útil de partida, no solo de práctica.',
    icon: Target,
  },
  {
    title: 'Sistema anti-tilt',
    description: 'Protocolos mentales de 30 segundos para recuperar foco entre rondas y mantener consistencia.',
    icon: BrainCircuit,
  },
  {
    title: 'Decisión bajo presión',
    description: 'Framework de lectura de ronda para saber cuándo pelear, cuándo reposicionar y cuándo guardar.',
    icon: TimerReset,
  },
];

const modules = [
  'Blueprint de calentamiento de 20 minutos estilo pro.',
  'Plantillas de entrenamiento por rol: entry, lurker y anchor.',
  'Mapa mental de duelos: crosshair placement por zona.',
  'Checklist pre y post scrim para mejorar cada sesión.',
  'Plan semanal para rankear sin quemarte.',
];

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-500 selection:text-white">
      <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-bold tracking-tight">
            <Crosshair className="h-5 w-5 text-blue-600" />
            <span>CS2 Precision Program</span>
          </div>
          <a href="#cta" className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">
            Quiero entrar
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-blue-100">
          <div className="absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-300/30 blur-3xl" />
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-blue-700">
                Método tipo Hormozi + Brunson
              </p>
              <h1 className="text-4xl font-black leading-tight text-slate-950 md:text-6xl">
                Domina tu aim en CS2 con un sistema claro, medible y repetible.
              </h1>
              <p className="mt-6 text-lg text-slate-600">
                Una landing diseñada para convertir: hook fuerte, promesa clara, mecanismo único y oferta directa para jugadores que quieren rendimiento real.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#cta" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
                  Reservar mi plaza <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#vsl" className="rounded-xl border border-blue-200 px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50">
                  Ver estructura VSL
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl border border-blue-300/60" />
              <img
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80"
                alt="Jugador competitivo entrenando en Counter-Strike 2"
                className="relative h-full min-h-80 w-full rounded-3xl object-cover shadow-2xl"
              />
              <div className="pointer-events-none absolute inset-0 rounded-3xl border-2 border-blue-400/70 [animation:aimPulse_2s_ease-in-out_infinite]" />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-3xl font-extrabold md:text-4xl">Si esto te pasa, este curso es para ti</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {painPoints.map((item) => (
              <article key={item} className="rounded-2xl border border-blue-100 bg-blue-50/40 p-6">
                <p className="text-lg text-slate-700">{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-blue-100 bg-slate-950 text-white" id="vsl">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">VSL Placeholder</p>
              <h3 className="mt-3 text-3xl font-extrabold md:text-4xl">Aquí irá tu VSL de ventas (sin incrustar vídeo por ahora)</h3>
              <p className="mt-4 text-slate-300">
                Estructura recomendada: gran promesa, demostración del mecanismo, prueba social, oferta, garantía y llamado a la acción.
              </p>
            </div>
            <div className="rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-950 to-slate-900 p-8">
              <div className="flex aspect-video items-center justify-center rounded-2xl border border-dashed border-blue-400/60">
                <PlayCircle className="h-14 w-14 text-blue-300" />
              </div>
              <p className="mt-4 text-sm text-blue-200">Espacio listo para insertar tu vídeo cuando quieras.</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-3xl font-extrabold md:text-4xl">Lo que incluye el curso</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {pillars.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-2xl border border-blue-100 p-6 shadow-sm">
                <Icon className="h-7 w-7 text-blue-600" />
                <h3 className="mt-4 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-slate-600">{description}</p>
              </article>
            ))}
          </div>

          <ul className="mt-10 space-y-3 rounded-2xl border border-blue-100 bg-white p-6">
            {modules.map((module) => (
              <li key={module} className="flex items-start gap-3 text-slate-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-blue-600" />
                <span>{module}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="cta" className="border-t border-blue-100 bg-blue-600">
          <div className="mx-auto max-w-6xl px-6 py-16 text-center text-white">
            <h2 className="text-3xl font-black md:text-5xl">Empieza hoy y conviértete en un jugador consistente.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-blue-100">
              Diseño limpio en blanco y azul, con una narrativa de conversión directa y elementos visuales de CS2 listos para vender tu curso.
            </p>
            <a href="#" className="mt-8 inline-flex rounded-xl bg-white px-8 py-4 font-bold text-blue-700 transition hover:bg-blue-50">
              Acceder al entrenamiento
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-blue-100 bg-white py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} CS2 Precision Program · Landing demo estilo clean conversion.
      </footer>

      <style>{`
        @keyframes aimPulse {
          0%, 100% {
            transform: scale(0.95);
            opacity: 0.35;
          }
          50% {
            transform: scale(1.02);
            opacity: 0.8;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
