# NexoMed_G5
Proyecto web universitario (Grupo 5) sobre robótica médica, rehabilitación y tecnologías de asistencia.

## Integrantes
- Laura (`Lauuep04`)
- Nico (`nicodesilva2008-maker`)
- Carlos (`carlosnarvaez17`)

## Diseño del producto

### Producto desarrollado

NexoMed Robotics desarrolla **NexoMove**, una propuesta de exoesqueleto robótico para asistencia a sesiones supervisadas de rehabilitación de las extremidades inferiores. El concepto combina estructura ajustable, asistencia mecánica graduable, sensores básicos y una interfaz profesional para configurar ejercicios y revisar resúmenes sencillos de la actividad realizada.

NexoMove surge del tema elegido en la Práctica 1 sobre robótica médica, rehabilitación y tecnologías de asistencia. Esta elección permite estudiar cómo la tecnología puede apoyar un proceso sanitario real sin sustituir el criterio ni la interacción del profesional.

### Problema que pretende resolver

En las sesiones de rehabilitación, la repetición guiada de movimientos puede requerir apoyo físico, atención continua y supervisión individualizada por parte del fisioterapeuta. Esto puede hacer que sea difícil mantener una práctica estructurada durante toda la sesión y convertir los datos básicos de actividad en información comprensible para valorar cómo continuar.

NexoMove plantea apoyar estas tareas mediante un sistema que asista mecánicamente el movimiento dentro de límites definidos, registre variables descriptivas como el tiempo de actividad o las repeticiones y permita al profesional configurar, pausar o detener cada ejercicio. El objetivo no es imponer un movimiento ni ofrecer diagnósticos, sino aportar una herramienta complementaria bajo supervisión humana.

### Necesidades de los usuarios

Las principales necesidades consideradas son:

- **Profesionales de rehabilitación:** disponer de una asistencia configurable, conservar el control clínico de la sesión y contar con información útil sin distraerse de la atención a la persona.
- **Personas en rehabilitación:** practicar movimientos con apoyo adaptable, comunicar molestias y mantener una experiencia de ejercicio segura y centrada en sus capacidades.
- **Centros sanitarios y docentes:** explorar una solución que pueda integrarse en el flujo de trabajo, facilitar la formación y permitir evaluar su usabilidad antes de plantear una implantación real.
- **Pacientes y profesionales:** mantener la privacidad, la seguridad, la supervisión y la claridad sobre las capacidades y los límites del sistema.

### Justificación de la elección

NexoMove es una opción adecuada para el tema del proyecto porque se encuentra en la intersección entre robótica vestible, asistencia al movimiento y rehabilitación supervisada. A diferencia de soluciones centradas únicamente en el seguimiento digital, esta propuesta combina apoyo físico y registro de información. Además, permite abordar aspectos fundamentales de ingeniería, como seguridad, diseño centrado en el usuario, privacidad, accesibilidad y responsabilidad tecnológica.

La solución también se adapta al alcance académico del trabajo: permite desarrollar una propuesta completa sin afirmar que exista un dispositivo real. Su viabilidad futura dependería de prototipos, evaluación con profesionales y usuarios, pruebas técnicas y validaciones clínicas.

### Propuesta de valor

La propuesta de valor de NexoMove consiste en ofrecer una asistencia mecánica adaptable y una experiencia de seguimiento sencilla que complementen el trabajo del profesional. El sistema busca reducir la carga de supervisión física durante ejercicios repetitivos, estructurar la sesión y facilitar que el equipo revise información básica junto con su observación clínica.

Su principal diferencia no reside en automatizar la rehabilitación, sino en mantener una relación de colaboración: el profesional decide cómo usar el sistema, la persona comunica sus sensaciones y el dispositivo aporta apoyo graduable dentro de los parámetros establecidos. En consecuencia, la tecnología acompaña al proceso humano y las decisiones continúan perteneciendo a profesionales cualificados.

## Criterios de asignación de roles

La distribución de responsabilidades se ha diseñado para que cada integrante lidere un área de la startup, pero también colabore con las otras dos. Los roles asignados aprovechan los intereses mostrados por cada miembro, distribuyen las tareas principales del proyecto y mantienen una separación clara entre decisión estratégica, desarrollo y comunicación.

### Laura Echeverry Pérez

- **Roles:** CEO, CTO y responsable de UX/UI.
- **Habilidades y fortalezas:** visión global del proyecto, capacidad de liderazgo, comprensión del producto tecnológico y atención al diseño de la experiencia de usuario.
- **Intereses:** coordinación de la identidad de la startup, desarrollo de la solución tecnológica y creación de una interfaz comprensible y centrada en las personas.
- **Responsabilidades:** definir la visión y las prioridades generales, supervisar las decisiones técnicas, orientar el diseño del producto y asegurar que la experiencia resulte clara y coherente con las necesidades de profesionales y usuarios.
- **Justificación:**

### Nicolás de Silva Plaza

- **Roles:** CPO y COO.
- **Habilidades y fortalezas:** orientación al producto, planificación estratégica, organización del trabajo y capacidad para transformar objetivos en tareas ejecutables.
- **Intereses:** definir qué debe ofrecer NexoMove, cómo se estructura su desarrollo y cómo se coordina su puesta en marcha dentro del alcance académico.
- **Responsabilidades:** priorizar funcionalidades, mantener una definición clara del producto, ordenar los materiales necesarios, planificar el avance y coordinar la ejecución de las actividades.
- **Justificación:**

### Carlos Ariel Narváez Ramos

- **Roles:** CMO y CFO.
- **Habilidades y fortalezas:** comunicación, posicionamiento de marca, planificación financiera, control de costes y valoración de la viabilidad económica.
- **Intereses:** explicar el proyecto a usuarios e interesados, construir una imagen coherente de la startup y estudiar si el modelo propuesto puede mantenerse de forma realista.
- **Responsabilidades:** diseñar la estrategia de comunicación y marketing, preparar el discurso de presentación, elaborar presupuestos básicos, controlar costes y analizar las modalidades de sostenibilidad propuestas.
- **Justificación:**

## Tecnologías utilizadas

La aplicación se ha desarrollado como una página web estática, sin utilizar frameworks ni una API externa. El equipo ha separado la estructura, la presentación y el comportamiento para facilitar el mantenimiento y la organización de cada sección.

### HTML

HTML5 constituye la base de todas las páginas del proyecto. Se utiliza para crear la estructura semántica de la navegación, las secciones principales, los artículos, las listas, los formularios y los perfiles del equipo. Elementos como `header`, `main`, `section`, `article`, `nav`, `footer`, `details` y `summary` ayudan a organizar el contenido y a hacer más comprensible su significado.

HTML también permite enlazar las páginas mediante rutas relativas, representar gráficos sencillos con SVG y declarar metadatos como la codificación de caracteres y la configuración adaptable al dispositivo. La aplicación se encuentra organizada en `index.html` y varias páginas dentro de `public/`.

### CSS

El archivo [`css/styles.css`](css/styles.css) contiene los estilos compartidos por todo el sitio. CSS se emplea para definir:

- La identidad visual mediante variables de color y tipografías.
- La distribución de bloques con Flexbox y Grid.
- El diseño de la cabecera, tarjetas, botones, tablas de información, perfiles y formularios.
- La adaptación a diferentes tamaños de pantalla mediante reglas responsive.
- Estados visuales de enlaces, selección de elementos, foco mediante teclado y navegación desplegable.
- El comportamiento suave del desplazamiento dentro de la página.

Las ilustraciones decorativas se construyen principalmente con CSS y SVG. Esto permite mantener una estética coherente sin depender de imágenes externas para las estructuras y gráficos principales.

### JavaScript

El proyecto utiliza JavaScript de forma limitada y sin bibliotecas externas. El archivo [`js/contacto.js`](js/contacto.js) se enlaza desde [`public/contacto.html`](public/contacto.html) mediante una etiqueta `<script src="../js/contacto.js"></script>` y realiza tres funciones:

- Selecciona el formulario mediante `document.querySelector`.
- Escucha el evento `submit` para evitar el envío real de los datos.
- Redirige a la página de confirmación usando `window.location.href`.

El mismo código habilita el botón de envío después de cargar la página y la demostración incluye la validación de campos proporcionada por el navegador. El formulario no almacena ni transmite datos: sirve para representar el flujo visual de una futura implementación.

### Recursos y herramientas adicionales

- **SVG:** se utiliza para iconos, logotipos, esquemas conceptuales y algunas ilustraciones del producto. Permite escalar los gráficos sin perder calidad.
- **Imágenes locales:** las fotografías del equipo se almacenan en `images/` y se muestran mediante elementos `img` con texto alternativo.
- **Visual Studio Code:** editor utilizado para escribir, organizar y revisar el código HTML, CSS y JavaScript.
- **Live Server:** extensión utilizada para ejecutar el sitio durante el desarrollo y comprobar los cambios en el navegador.
- **Navegador web:** herramienta de prueba para visualizar la página, comprobar enlaces, validar formularios y revisar el diseño en distintos tamaños de ventana.
- **Git y GitHub:** utilizados para controlar las versiones del proyecto, colaborar mediante cambios y conservar el historial del trabajo.

### Aprendizajes obtenidos

Durante el desarrollo hemos aprendido a estructurar una aplicación web completa a partir de tecnologías básicas. Con HTML hemos comprendido la importancia de la semántica, los enlaces relativos, la accesibilidad y la organización coherente de los contenidos. Con CSS hemos adquirido experiencia en variables, diseño responsive, maquetación con Flexbox y Grid, estados interactivos y mantenimiento de una identidad visual uniforme.

Con JavaScript hemos practicado la selección de elementos, la gestión de eventos, la prevención del envío de formularios y la navegación entre páginas. También hemos aprendido a distinguir entre una demostración visual y una funcionalidad real: el formulario actual muestra el flujo de interacción, pero no envía ni almacena información.

Además, hemos aprendido a integrar diseño y desarrollo en un proyecto colaborativo, a dividir responsabilidades, a revisar la consistencia de varias páginas y a probar la interfaz desde el navegador. El principal aprendizaje técnico ha sido que una solución funcional puede construirse sin un framework complejo, siempre que se mantengan un HTML claro, un CSS organizado y un JavaScript sencillo y centrado en necesidades concretas.
