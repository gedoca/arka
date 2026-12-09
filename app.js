// ARKA 2027 · sitio web

// Enlace al Google Form de preinscripción. Mientras esté vacío,
// los botones de preinscripción llevan a la sección de contacto.
const FORM_PREINSCRIPCION = 'https://docs.google.com/forms/d/e/1FAIpQLScazBfXyHV2ueL9klJ8u8G-ydIKBNRN-0Q2q1ynQn61AwsD2A/viewform?usp=header';

// Agenda 2027. tipo: auto = presencial de autoconocimiento, retiro, forma = formación
const AGENDA = [
  { fecha: '2 al 4 de abril', mes: 'Abr', tipo: 'auto', nombre: 'Ego y máscara',
    texto: 'Empezamos el viernes 2 con un encuentro presencial para conocernos. Máscaras, mecanismos de defensa y heridas primarias: lo que mostramos, lo que escondemos y lo que eso nos cuesta.' },
  { fecha: '30 de abril al 2 de mayo', mes: 'May', tipo: 'retiro', nombre: 'Caracteres y eneagrama',
    texto: 'Los caracteres y los eneatipos como mapas para comprender la personalidad, vividos en un retiro que incluye su integración.' },
  { fecha: '22 y 23 de mayo', mes: 'May', tipo: 'forma', nombre: 'Técnicas contemplativas',
    texto: 'La meditación y la presencia como recursos del acompañante y como herramientas para la sesión.' },
  { fecha: '26 y 27 de junio', mes: 'Jun', tipo: 'auto', nombre: 'Consciencia corporal y emocional',
    texto: 'Percibir cómo se expresa lo que somos en el cuerpo y en las emociones, y asumir esa vivencia encarnada.' },
  { fecha: '21 y 22 de agosto', mes: 'Ago', tipo: 'forma', nombre: 'Técnicas expresivas y supresivas',
    texto: 'Herramientas gestálticas para acompañar la expresión, el contacto y lo que emerge en sesión.' },
  { fecha: '17 al 19 de septiembre', mes: 'Sep', tipo: 'retiro', nombre: 'Meditación y respiración holotrópica',
    texto: 'Un retiro para explorar la consciencia a través de la respiración, la meditación y el trabajo grupal.' },
  { fecha: '16 y 17 de octubre', mes: 'Oct', tipo: 'auto', nombre: 'Sistémica y constelaciones familiares',
    texto: 'Mirar la propia historia familiar como sistema: lugares, lealtades y vínculos que nos ordenan y nos sostienen.' },
  { fecha: '6 y 7 de noviembre', mes: 'Nov', tipo: 'forma', nombre: 'Técnicas psicocorporales',
    texto: 'Danza, movimiento y teatro como herramientas terapéuticas.' },
  { fecha: '26 al 28 de noviembre', mes: 'Nov', tipo: 'retiro', nombre: 'Cicloritual',
    texto: 'Ritual de integración en estados ampliados de consciencia. Cierre del camino de autoconocimiento. Requiere entrevista previa y haber hecho antes al menos un retiro o dos módulos.' },
  { fecha: '22 y 23 de enero de 2028', mes: 'Ene', tipo: 'forma', nombre: 'Técnicas integrativas',
    texto: 'Cómo ayudar a integrar lo vivido: cierre de procesos, elaboración y puentes hacia la vida cotidiana.' },
  { fecha: '19 y 20 de febrero de 2028', mes: 'Feb', tipo: 'forma', nombre: 'Supervisión a mitad de camino, diseño y encuadre',
    texto: 'Cierre del primer año de formación: supervisión de la práctica, encuadre del trabajo como acompañante y diseño del trabajo final que se presenta al terminar el segundo año.' }
];

const ETIQUETAS = { auto: 'Autoconocimiento', retiro: 'Retiro', forma: 'Formación' };

function pintarAgenda() {
  const lista = document.getElementById('linea-tiempo');
  if (!lista) return;
  lista.innerHTML = AGENDA.map(m => `
    <li class="encuentro encuentro-${m.tipo}" data-tipo="${m.tipo}">
      <div class="encuentro-mes" aria-hidden="true">${m.mes}</div>
      <div class="encuentro-cuerpo">
        <p class="encuentro-meta"><span class="chip chip-${m.tipo}">${ETIQUETAS[m.tipo]}</span> ${m.fecha}</p>
        <h3>${m.nombre}</h3>
        <p>${m.texto}</p>
      </div>
    </li>`).join('');
}

function filtrosAgenda() {
  const botones = document.querySelectorAll('#agenda .filtro');
  botones.forEach(b => b.addEventListener('click', () => {
    botones.forEach(x => x.classList.toggle('activo', x === b));
    const f = b.dataset.filtro;
    document.querySelectorAll('.encuentro').forEach(e => {
      e.hidden = !(f === 'todos' || e.dataset.tipo === f || (f === 'auto' && e.dataset.tipo === 'retiro'));
    });
  }));
}

function menuMovil() {
  const boton = document.getElementById('menu-movil');
  const menu = document.getElementById('menu');
  boton.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    boton.setAttribute('aria-expanded', abierto);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('abierto');
    boton.setAttribute('aria-expanded', 'false');
  }));
}

function cabeceraAlBajar() {
  const cab = document.getElementById('cabecera');
  const actualizar = () => cab.classList.toggle('solida', window.scrollY > 40);
  window.addEventListener('scroll', actualizar, { passive: true });
  actualizar();
}

// Botones de preinscripción: abren el Google Form cuando esté el enlace
function botonesPreinscripcion() {
  if (!FORM_PREINSCRIPCION) return;
  document.querySelectorAll('.link-preinscripcion').forEach(a => {
    a.href = FORM_PREINSCRIPCION;
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

function notasEquipo() {
  const boton = document.getElementById('toggle-notas');
  if (!boton) return;
  boton.addEventListener('click', () => {
    const ver = document.body.classList.toggle('ver-notas');
    boton.textContent = ver ? 'Ocultar notas' : 'Ver notas del equipo';
    boton.setAttribute('aria-pressed', ver);
  });
}

pintarAgenda();
filtrosAgenda();
menuMovil();
cabeceraAlBajar();
botonesPreinscripcion();
notasEquipo();
