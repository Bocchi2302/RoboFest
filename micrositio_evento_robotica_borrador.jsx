import { useMemo, useState } from 'react';

export default function MicrositioRobotica() {
  const [selectedCompetition, setSelectedCompetition] = useState(null);
  const [showGeneralRules, setShowGeneralRules] = useState(false);

  const palette = {
    midnight: '#0B1020',
    deepBlue: '#1D4ED8',
    electricBlue: '#38BDF8',
    royalPurple: '#6D28D9',
    violet: '#8B5CF6',
    lavender: '#C4B5FD',
    white: '#F8FAFC',
    slate: '#CBD5E1',
    success: '#22C55E',
  };

  const generalRules = [
    'Peso máximo para robots terrestres: 600 g (excepto RoboNav Challenge).',
    'Prototipos seguros: sin puntas expuestas, cables sueltos ni elementos inflamables.',
    'Sensores permitidos: IR, ultrasónicos, color, IMU, cámaras y módulos inalámbricos.',
    'Cada equipo tendrá 3 minutos previos para calibración en zona de espera.',
    'No se permite interferencia con otros robots ni controladores.',
    'Las decisiones del jurado son finales.',
  ];

  const agenda = [
    'Convocatoria e inscripciones',
    'Publicación del reglamento técnico',
    'Jornada de clasificación',
    'Finales y premiación',
  ];

  const competitionDetails = [
    {
      id: 'luz-roja-verde-azul',
      title: 'Luz Roja – Luz Verde – Luz Azul',
      desc: 'Detección de color, reacción precisa y control de movimiento en tiempo real.',
      summary:
        'El robot debe identificar el color proyectado en pantalla y ejecutar la acción correcta con rapidez y precisión.',
      rules: [
        'Verde: avanzar.',
        'Rojo: detenerse por completo.',
        'Azul: retroceder de forma controlada.',
        'Cada color dura entre 4 y 15 segundos.',
        'Tamaño máximo del robot: 20 x 15 x 15 cm.',
      ],
      tools: [
        'ESP32 o Arduino Mega',
        'Sensor RGB TCS34725 o cámara',
        'Controlador de motores L298N o TB6612',
        'Motores DC con caja reductora',
      ],
      scoring: [
        'Reacción correcta al color: +10 pts',
        'Completar pista sin fallos: +20 pts',
        'Acción incorrecta: penalización de tiempo',
      ],
      winner: 'Gana el robot que complete la pista primero sin fallos.',
    },
    {
      id: 'laberinto-autonomo',
      title: 'Laberinto – Robot Solucionador',
      desc: 'Navegación inteligente, percepción del entorno y toma de decisiones.',
      summary:
        'El robot debe resolver un laberinto sin intervención humana usando navegación autónoma en tiempo real.',
      rules: [
        'Tiempo máximo por intento: 3 minutos.',
        'Peso máximo: 600 g.',
        'Dimensiones máximas: 20 x 15 x 15 cm.',
        'Autonomía total durante la ejecución.',
      ],
      tools: [
        'ESP32 o Arduino Mega',
        'Sensor ultrasónico HC-SR04',
        'Sensores IR/cámara/LIDAR (opcional)',
        'Controlador TB6612 o L298N',
      ],
      scoring: [
        'Completar el laberinto: +30 pts',
        'Impacto contra pared: penalización de tiempo',
      ],
      winner: 'Gana el equipo con más puntos y mejor tiempo de resolución.',
    },
    {
      id: 'maestro-esclavo',
      title: 'Maestro–Esclavo',
      desc: 'Coordinación, réplica de trayectorias y comunicación entre robots.',
      summary:
        'El robot Maestro recorre la pista bajo control remoto y el robot Esclavo debe replicarla de forma autónoma.',
      rules: [
        'Peso máximo por robot: 600 g.',
        'Dimensiones máximas: 20 x 15 x 15 cm.',
        'El Maestro lo controla solo el capitán del equipo.',
        'El Esclavo debe ejecutar sin ayuda humana.',
      ],
      tools: [
        'Sistema RC 2.4 GHz',
        'ESP32',
        'Módulos WiFi/Bluetooth/NRF24L01',
        'Controlador TB6612 o L298N',
      ],
      scoring: [
        'Recorrido replicado correctamente: +30 pts',
        'Diferencia de trayectoria < 10 cm: +10 pts',
        'Diferencia de trayectoria > 10 cm: -5 pts',
      ],
      winner: 'Gana la réplica más precisa y rápida.',
    },
    {
      id: 'botes-rc',
      title: 'Botes RC',
      desc: 'Carrera acuática de velocidad, maniobrabilidad y precisión entre boyas.',
      summary:
        'Competencia en piscina o lago donde cada bote debe completar un circuito delimitado por boyas.',
      rules: [
        'Dimensiones máximas: 30 x 15 cm.',
        'Sin límite de peso si mantiene flotabilidad estable.',
        'Motores brushed o brushless permitidos.',
        'Sistema RC libre (recomendado 2.4 GHz).',
      ],
      tools: [
        'Motores brushed o brushless',
        'Sistema RC transmisor/receptor 2.4 GHz',
        'ESC para control de motor',
        'Servo de dirección e impermeabilización',
      ],
      scoring: [
        'Completar recorrido: +30 pts',
        'Tiempo rápido: +10 pts',
        'Tocar boya: penalización de tiempo',
        'Colisión deliberada: -15 pts',
      ],
      winner: 'Gana el bote más rápido con menos penalizaciones.',
    },
    {
      id: 'seguidor-linea-mixta',
      title: 'Seguidor de Línea Mixta',
      desc: 'Seguimiento de línea con cambios de contraste en tiempo real.',
      summary:
        'El robot sigue una pista que alterna negro sobre blanco y blanco sobre negro de forma inesperada.',
      rules: [
        'Peso máximo: 600 g.',
        'Dimensiones máximas: 20 x 15 x 15 cm.',
        'No se permiten turbinas ni sistemas de succión.',
        'Máximo 3 salidas de pista por intento.',
      ],
      tools: [
        'ESP32 o Arduino Nano',
        'Array de sensores IR o cámara',
        'Controlador L298N/TB6612',
        'Motores DC con caja reductora',
      ],
      scoring: [
        'Completar pista: +30 pts',
        'Tiempo rápido: +10 pts',
        'Salida de pista: -5 pts',
      ],
      winner: 'Gana el robot más rápido y estable.',
    },
    {
      id: 'robonav',
      title: 'RoboNav Challenge',
      desc: 'Mapeo, visión artificial y navegación por checkpoints.',
      summary:
        'Prueba de navegación autónoma interior con mapeo, esquiva de obstáculos y detección de checkpoints con QR o AprilTags.',
      rules: [
        'Dimensiones máximas del robot: 20 x 20 cm.',
        'Obligatorio usar cámara para detectar checkpoints.',
        'Tiempo máximo por intento: 15 minutos.',
        'Se permite reinicio manual con penalización.',
      ],
      tools: [
        'Raspberry Pi 4, Jetson Nano o portátil',
        'Cámara',
        'Sensores HC-SR04/IR/LIDAR/Kinect',
        'Controlador de motores L298N/TB6612',
      ],
      scoring: [
        'QR detectado y registrado: +10 pts',
        'Tiempo rápido: +5 pts',
        'Colisión con obstáculo: -5 pts',
        'Reinicio manual: -10 pts',
      ],
      winner: 'Gana el equipo con mayor puntaje total.',
    },
  ];

  const cards = useMemo(
    () => competitionDetails.map(({ id, title, desc }) => ({ id, title, desc })),
    [competitionDetails]
  );

  return (
    <div
      className="min-h-screen"
      style={{
        background: `linear-gradient(135deg, ${palette.midnight} 0%, ${palette.royalPurple} 45%, ${palette.deepBlue} 100%)`,
        color: palette.white,
      }}
    >
      <header className="border-b border-white/10 backdrop-blur-sm bg-black/10 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-slate-300">
              Facultad de Ingeniería de Sistemas y Mecatrónica
            </div>
            <h1 className="text-2xl md:text-3xl font-bold">RoboFest University 2026</h1>
          </div>

          <nav className="hidden md:flex gap-6 text-sm text-slate-200">
            <a href="#competencias" className="hover:text-white">Competencias</a>
            <a href="#agenda" className="hover:text-white">Agenda</a>
            <a href="#inscripcion" className="hover:text-white">Inscripción</a>
            <a href="#sponsors" className="hover:text-white">Sponsors</a>
          </nav>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 pt-16 pb-12 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 bg-white/10 border border-white/15 text-sm text-slate-100">
            Innovación · Robótica · Competencia · STEM
          </div>
          <h2 className="mt-6 text-4xl md:text-6xl font-black leading-tight">
            El evento donde la <span style={{ color: palette.electricBlue }}>ingeniería</span> y la{' '}
            <span style={{ color: palette.lavender }}>autonomía</span> compiten.
          </h2>
          <p className="mt-6 text-lg text-slate-200 max-w-2xl">
            Competencias de robótica diseñadas para poner a prueba visión artificial, navegación,
            seguimiento de línea, coordinación maestro–esclavo y control RC.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              className="px-6 py-3 rounded-2xl font-semibold shadow-lg"
              style={{ backgroundColor: palette.electricBlue, color: palette.midnight }}
            >
              Inscribirme ahora
            </button>
            <button
              className="px-6 py-3 rounded-2xl font-semibold border border-white/20 bg-white/5"
              onClick={() => setShowGeneralRules(true)}
            >
              Ver reglamento
            </button>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-[28px] p-6 bg-white/10 border border-white/10 shadow-2xl">
            <div className="text-sm uppercase tracking-[0.2em] text-slate-300">Identidad visual</div>
            <div className="mt-4 grid grid-cols-3 md:grid-cols-4 gap-3">
              {Object.entries(palette).slice(0, 8).map(([name, color]) => (
                <div key={name} className="rounded-2xl overflow-hidden border border-white/10 bg-white/5">
                  <div className="h-16" style={{ backgroundColor: color }} />
                  <div className="p-3 text-xs">
                    <div className="font-semibold">{name}</div>
                    <div className="text-slate-300">{color}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] p-6 bg-black/20 border border-white/10">
            <div className="text-sm uppercase tracking-[0.2em] text-slate-300">Mensaje principal</div>
            <p className="mt-3 text-xl font-semibold">Construye. Programa. Compite.</p>
            <p className="mt-2 text-slate-200">
              Una experiencia pensada para colegios, semilleros y estudiantes universitarios.
            </p>
          </div>
        </div>
      </section>

      <section id="competencias" className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-slate-300">Borrador 1</div>
            <h3 className="text-3xl font-bold">Sección de competencias destacadas</h3>
          </div>
          <div className="text-slate-300 text-sm">Diseño enfocado en conversión e inscripción</div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {cards.map((card) => (
            <div
              key={card.id}
              className="rounded-[24px] p-6 bg-white/10 border border-white/10 hover:bg-white/15 transition-all shadow-xl"
            >
              <div
                className="w-12 h-12 rounded-2xl mb-4"
                style={{ background: `linear-gradient(135deg, ${palette.violet}, ${palette.electricBlue})` }}
              />
              <h4 className="text-lg font-bold">{card.title}</h4>
              <p className="mt-3 text-slate-200 text-sm">{card.desc}</p>
              <button
                className="mt-5 text-sm font-semibold"
                style={{ color: palette.electricBlue }}
                onClick={() =>
                  setSelectedCompetition(
                    competitionDetails.find((item) => item.id === card.id) || null
                  )
                }
              >
                Conocer más →
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="agenda" className="max-w-7xl mx-auto px-6 py-10 grid lg:grid-cols-2 gap-6">
        <div className="rounded-[28px] p-7 bg-white/10 border border-white/10">
          <div className="text-sm uppercase tracking-[0.2em] text-slate-300">Borrador 2</div>
          <h3 className="mt-2 text-3xl font-bold">Bloque informativo del evento</h3>
          <p className="mt-3 text-slate-200">
            Este enfoque funciona mejor para una versión más institucional del micrositio,
            con énfasis en cronograma, reglamento y lineamientos.
          </p>
          <div className="mt-6 space-y-3">
            {agenda.map((item, i) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-2xl px-4 py-3 bg-black/20 border border-white/10"
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center font-bold"
                  style={{ backgroundColor: palette.royalPurple }}
                >
                  {i + 1}
                </div>
                <div>{item}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          id="inscripcion"
          className="rounded-[28px] p-7 bg-gradient-to-br from-cyan-400/20 to-violet-500/20 border border-white/10"
        >
          <div className="text-sm uppercase tracking-[0.2em] text-slate-200">Formulario base</div>
          <h3 className="mt-2 text-3xl font-bold">Inscripción rápida</h3>
          <div className="mt-6 grid gap-4">
            <input
              className="rounded-2xl px-4 py-3 bg-white/10 border border-white/10 placeholder:text-slate-300 outline-none"
              placeholder="Nombre del equipo"
            />
            <input
              className="rounded-2xl px-4 py-3 bg-white/10 border border-white/10 placeholder:text-slate-300 outline-none"
              placeholder="Capitán del equipo"
            />
            <input
              className="rounded-2xl px-4 py-3 bg-white/10 border border-white/10 placeholder:text-slate-300 outline-none"
              placeholder="Correo institucional"
            />
            <select className="rounded-2xl px-4 py-3 bg-white/10 border border-white/10 outline-none text-slate-200">
              <option>Selecciona una competencia</option>
              {competitionDetails.map((item) => (
                <option key={item.id}>{item.title}</option>
              ))}
            </select>
            <button
              className="rounded-2xl px-5 py-3 font-bold"
              style={{ backgroundColor: palette.violet }}
            >
              Enviar inscripción
            </button>
          </div>
        </div>
      </section>

      <section id="sponsors" className="max-w-7xl mx-auto px-6 py-10">
        <div className="rounded-[28px] p-7 bg-black/20 border border-white/10">
          <div className="text-sm uppercase tracking-[0.2em] text-slate-300">
            Patrocinio y proyección
          </div>
          <h3 className="mt-2 text-3xl font-bold">Espacio para sponsors y aliados</h3>
          <p className="mt-3 text-slate-200 max-w-3xl">
            Zona para logos, activaciones, kits STEM, impresión 3D y promoción institucional
            orientada a colegios y semilleros.
          </p>
          <div className="mt-6 grid md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-24 rounded-2xl border border-dashed border-white/20 bg-white/5 flex items-center justify-center text-slate-300"
              >
                Logo sponsor {i}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="max-w-7xl mx-auto px-6 py-10 text-sm text-slate-300">
        © 2026 RoboFest University · Micrositio borrador para evaluación visual.
      </footer>

      {(selectedCompetition || showGeneralRules) && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[28px] p-6 md:p-8 border border-white/15 bg-slate-950/95 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-slate-400">
                  {showGeneralRules ? 'Reglamento general' : 'Detalle de competencia'}
                </div>
                <h4 className="mt-2 text-2xl md:text-3xl font-bold">
                  {showGeneralRules ? 'Reglas generales del evento' : selectedCompetition?.title}
                </h4>
              </div>
              <button
                className="rounded-xl px-3 py-2 text-sm border border-white/20 bg-white/5 hover:bg-white/10"
                onClick={() => {
                  setSelectedCompetition(null);
                  setShowGeneralRules(false);
                }}
              >
                Cerrar
              </button>
            </div>

            {showGeneralRules ? (
              <div className="mt-6">
                <p className="text-slate-200 text-sm md:text-base">
                  Estas reglas aplican para todas las competencias y complementan las condiciones específicas de cada prueba.
                </p>
                <ul className="mt-4 space-y-3 text-slate-200 text-sm md:text-base">
                  {generalRules.map((rule) => (
                    <li key={rule} className="rounded-xl px-4 py-3 bg-white/5 border border-white/10">
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              selectedCompetition && (
                <div className="mt-6 space-y-6">
                  <div>
                    <h5 className="text-sm uppercase tracking-[0.2em] text-slate-400">Resumen</h5>
                    <p className="mt-2 text-slate-200">{selectedCompetition.summary}</p>
                  </div>

                  <div>
                    <h5 className="text-sm uppercase tracking-[0.2em] text-slate-400">Reglas clave</h5>
                    <ul className="mt-3 space-y-2 text-slate-200 text-sm md:text-base">
                      {selectedCompetition.rules.map((rule) => (
                        <li key={rule} className="rounded-xl px-4 py-3 bg-white/5 border border-white/10">
                          {rule}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-sm uppercase tracking-[0.2em] text-slate-400">
                      Herramientas permitidas
                    </h5>
                    <ul className="mt-3 space-y-2 text-slate-200 text-sm md:text-base">
                      {selectedCompetition.tools.map((tool) => (
                        <li key={tool} className="rounded-xl px-4 py-3 bg-white/5 border border-white/10">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-sm uppercase tracking-[0.2em] text-slate-400">Puntuación</h5>
                    <ul className="mt-3 space-y-2 text-slate-200 text-sm md:text-base">
                      {selectedCompetition.scoring.map((item) => (
                        <li key={item} className="rounded-xl px-4 py-3 bg-white/5 border border-white/10">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl px-5 py-4 border border-cyan-300/25 bg-cyan-400/10 text-cyan-100 font-semibold">
                    {selectedCompetition.winner}
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
