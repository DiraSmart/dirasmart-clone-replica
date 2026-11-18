import { useState } from "react";
import { ArrowDown, ArrowRight, Cable, Cpu, Lightbulb, ToggleLeft, Wifi } from "lucide-react";
import { Link } from "react-router-dom";
import knxBadge from "@/assets/brands/knx-partner.png";
import "./premium-residential.css";

const scenes = [
  { title: ["Llegar", "Arrive"], detail: ["Enciende la entrada, abre las cortinas y ajusta el clima con una escena.", "Turn on the entry lights, open the curtains and adjust the climate with one scene."], image: "/premium/residencial/gira-control-ventana.webp", focus: "66% center" },
  { title: ["Cenar", "Dine"], detail: ["Ajusta la luz del comedor y el volumen de la música en esa zona.", "Set the dining room lighting and adjust the music in that zone."], image: "/premium/residencial/zennio-cocina.webp", focus: "47% center" },
  { title: ["Descansar", "Unwind"], detail: ["Cierra las cortinas de la sala y deja encendidas solo las luces que tú elijas.", "Close the living room curtains and leave just the lights you choose on."], image: "/premium/residencial/gira-dormitorio.webp", focus: "72% center" },
];

export default function PremiumResidential({ es, commercialPath }: { es: boolean; commercialPath: string }) {
  const [scene, setScene] = useState(0);
  const pick = (spanish: string, english: string) => es ? spanish : english;
  const locale = es ? 0 : 1;
  const active = scenes[scene];
  return <div className="premium-residential">
    <section className="premium-hero">
      <div className="premium-hero-copy">
        <h1>{pick("Automatización KNX para tu casa en Panamá", "KNX home automation in Panama")}</h1>
        <p>{pick("Diseñamos la instalación desde los planos. Controla iluminación, cortinas y clima desde una botonera, una pantalla en pared o la app.", "We design your installation from the drawings. Control lighting, shades and climate from a keypad, wall touchscreen or the app.")}</p>
        <div className="premium-actions">
          <a className="premium-primary" href="#hablemos">{pick("Hablemos de tu proyecto", "Discuss your project")} <ArrowRight size={17} aria-hidden /></a>
          <a href="#catalogo">{pick("Ver marcas y controles", "Explore brands and controls")} <ArrowDown size={15} aria-hidden /></a>
        </div>
        <div className="premium-cert"><img src={knxBadge} alt="" /> KNX Gold Partner</div>
      </div>
      <div className="premium-hero-photo">
        <img src="/premium/residencial/villa-ridderkerk.webp" alt={pick("Sala con control KNX Gira junto al acceso", "Living room with a Gira KNX control near the entrance")} />
      </div>
    </section>
    <div className="premium-shell">
      <section className="premium-section premium-experience">
        <div className="premium-scene">
          <img src={active.image} alt="" loading="lazy" style={{ objectPosition: active.focus }} />
          <div className="premium-scene-copy">
            <h2>{pick("Tu casa cambia con un toque", "One touch changes the room")}</h2>
            <div className="premium-scenes" role="group" aria-label={pick("Elegir escena", "Choose a scene")}>
              {scenes.map((item, i) => <button key={item.image} type="button" aria-pressed={scene === i} onClick={() => setScene(i)}>{item.title[locale]}</button>)}
            </div>
            <p aria-live="polite">{active.detail[locale]}</p>
          </div>
        </div>
      </section>
      <section className="premium-section premium-install" id="como-funciona">
        <div className="premium-intro">
          <h2>{pick("La misma luz, dos instalaciones", "One light, two installations")}</h2>
          <p>{pick("La diferencia está en cómo viaja la orden. Esto importa al decidir entre una obra nueva, una remodelación o una vivienda terminada.", "The difference is how the command travels. That matters when planning new construction, a renovation or a finished home.")}</p>
        </div>
        <div className="premium-paths">
          <div>
            <h3><Cable aria-hidden /> {pick("KNX cableado", "Wired KNX")}</h3>
            <ol aria-label={pick("Recorrido cableado", "Wired path")}><li><ToggleLeft aria-hidden />{pick("Botonera", "Keypad")}</li><li><Cable aria-hidden />{pick("Bus KNX TP", "KNX TP bus")}</li><li><Cpu aria-hidden />{pick("Actuador", "Actuator")}</li><li><Lightbulb aria-hidden />{pick("Luz", "Light")}</li></ol>
            <p>{pick("La orden circula por el bus dedicado. El actuador del tablero controla la luz por cable. Los controles locales previstos pueden funcionar sin internet con el bus y su alimentación disponibles.", "The command travels over the dedicated bus. The panel actuator controls the light by wire. Planned local controls can work without internet when the bus and its power supply are available.")}</p>
          </div>
          <div>
            <h3><Wifi aria-hidden /> Wi-Fi</h3>
            <ol aria-label={pick("Recorrido inalámbrico", "Wireless path")}><li><Cpu aria-hidden />{pick("Sistema DiraSmart", "DiraSmart system")}</li><li><Wifi aria-hidden />Wi-Fi</li><li><ToggleLeft aria-hidden />{pick("Interruptor", "Switch")}</li><li><Lightbulb aria-hidden />{pick("Luz", "Light")}</li></ol>
            <p>{pick("El sistema y el interruptor se comunican por Wi-Fi. El interruptor sigue conectado por cable a la luz. Evaluamos cobertura y equipos en cada espacio.", "The system and switch communicate over Wi-Fi. The switch remains wired to the light. We assess coverage and equipment in each space.")}</p>
          </div>
        </div>
      </section>
      <section className="premium-section premium-products" id="catalogo">
        <div className="premium-intro">
          <h2>{pick("Elige los controles y acabados", "Choose your controls and finishes")}</h2>
          <p>{pick("KNX es un estándar abierto. Seleccionamos botoneras, pantallas, sensores y actuadores por función, acabado y compatibilidad.", "KNX is an open standard. We select keypads, touchscreens, sensors and actuators by function, finish and compatibility.")}</p>
        </div>
        <div className="premium-showcase">
          <figure>
            <div className="premium-device"><img src="/premium/residencial/gvs-waltz-en-uso.webp" alt="" loading="lazy" /></div>
            <figcaption><h3>GVS Waltz Touch+ Pad</h3><p>{pick("Pantalla táctil y botones físicos para escenas, luces y cortinas.", "Touchscreen and physical buttons for scenes, lights and shades.")}</p></figcaption>
          </figure>
          <figure>
            <div className="premium-device"><img src="/premium/residencial/zennio-cx40-dormitorio.webp" alt="" loading="lazy" /></div>
            <figcaption><h3>Zennio CX40</h3><p>{pick("Pantalla compacta para los controles de una habitación.", "Compact touchscreen for room controls.")}</p></figcaption>
          </figure>
          <figure>
            <div className="premium-device"><img src="/premium/residencial/interra-ix4-negro.webp" alt="" loading="lazy" /></div>
            <figcaption><h3>Interra iX4</h3><p>{pick("Pantalla táctil de 4 pulgadas con sensor de temperatura.", "4-inch touchscreen with a temperature sensor.")}</p></figcaption>
          </figure>
        </div>
        <ul className="premium-brands" aria-label={pick("Otras marcas que podemos evaluar", "Other brands we can evaluate")}>
          {["HDL", "JUNG", "Basalte", "Gira", "ABB i-bus KNX", "Hager", "Theben", "MDT"].map(brand => <li key={brand}>{brand}</li>)}
        </ul>
        <p className="premium-note">{pick("Evaluamos Lutron, Sonos, Somfy y otros sistemas por separado, según los equipos y las interfaces disponibles.", "We assess Lutron, Sonos, Somfy and other systems separately based on equipment and available interfaces.")}</p>
      </section>
      <section className="premium-section premium-services">
        <div className="premium-project-image">
            <h2>{pick("De los planos a tus rutinas", "From drawings to daily routines")}</h2>
          <figure className="premium-hero-plan">
        <img src="/premium/residencial/plano-3d.png" width={1448} height={1086} alt={pick("Vista 3D de una casa con sala, comedor, dormitorio, terraza y controles en pared", "3D view of a home with living and dining rooms, bedroom, terrace and wall controls")} />
        <figcaption>{pick("Plano 3D", "3D floor plan")}</figcaption>
      </figure>
        </div>
        <div className="premium-project-copy">
        <dl>
          <div><dt>{pick("Controles y rutinas", "Controls and routines")}</dt><dd>{pick("Iluminación, climatización, cortinas, audio por zonas, sensores y accesos compatibles. El modo Shabbat puede configurarse según el calendario hebreo y las preferencias de tu familia.", "Lighting, climate, shades, zoned audio, sensors and compatible access controls. Shabbat mode can be configured around the Hebrew calendar and your family's preferences.")}</dd></div>
          <div><dt>{pick("Red y app", "Network and app")}</dt><dd>{pick("Diseñamos la red cableada y la cobertura Wi-Fi según el uso. La app DiraSmart reúne los controles compatibles por espacio y el acceso remoto se define según el proyecto.", "We plan wired networking and Wi-Fi coverage around how you use the home. The DiraSmart app brings compatible controls together by room, with remote access defined for the project.")}</dd></div>
          <div><dt>{pick("Entrega y soporte", "Handover and support")}</dt><dd>{pick("Coordinamos el bus y el tablero con tu equipo de obra, probamos las escenas contigo y dejamos documentada la instalación para facilitar el soporte y la ampliación.", "We coordinate the bus and panel with your construction team, test scenes with you and document the installation for support and future expansion.")}</dd></div>
        </dl>
        <Link to={commercialPath}>{pick("Ver soluciones para hoteles, edificios y comercios", "Explore solutions for hotels, buildings and businesses")} <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </section>
    </div>
  </div>;
}
