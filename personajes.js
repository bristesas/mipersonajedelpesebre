// Textos tomados de "Personajes del Pesebre.pdf".
// En "parrafos", lo que va entre ** se muestra en negrita.
const REY = [
  "Hoy te toca ser uno de los Reyes Magos, los que siguen la estrella.",
  "Ellos eran reyes. Seguramente no les faltaba nada: lideraban y acompañaban a personas y familias, y parecía que tenían todo resuelto. Pero tuvieron una corazonada: había un Rey más grande. No sabían quién era, pero sabían que había alguien superior a ellos.",
  "Y se dejaron conducir. Siguieron la estrella a pesar de la oscuridad y de lo que se decía. Confiaron en su intuición y en lo que sentían en el corazón. Pero no fueron con las manos vacías: prepararon el corazón y llevaron lo mejor que tenían para ofrecerle a Jesús.",
  "Y cuando lo encontraron, no importó dónde estaba. Frente a esa luz se vieron tan pequeños que su riqueza, su sabiduría y todo lo que tenían dejaron de importar. Dejaron todo ante Él, el verdadero Rey.",
  "Hoy los Reyes te preguntan: **¿qué es lo mejor de vos que le podés regalar a Jesús esta Navidad?** ¿Y qué te está costando dejar a sus pies?"
];

const PERSONAJES = {
  maria: { nombre: "María", parrafos: [
    "Hoy te toca ser María, la que contempla. La que lleva a Jesús adentro y se ocupa de preparar el momento para recibirlo.",
    "Quizás hoy estés caminando sin saber bien a dónde vas. María tampoco sabía dónde iba a nacer su hijo, pero tenía una certeza: estaba naciendo el Rey. Y eso le alcanzaba para confiar en Dios y en José, que la iba guiando paso a paso.",
    "Ella dio su sí sin entender mucho, seguramente con miedos, igual que vos. Pero se quedó presente y fiel, entregándose con amor. Y nunca se sintió sola: desde la Anunciación se supo acompañada.",
    "Imaginala en el camino, deteniéndose por momentos, tocándose la panza, sintiendo que ese Niño le daba esperanza y fuerza para seguir buscando un lugar, con todo lo que vendría.",
    "Hoy María te pregunta: **¿a qué te está costando darle tu sí?** Quizás sea el momento de confiar en que el plan de Dios es perfecto para vos, de soltar un poco y entregarte al camino, sabiéndote acompañado."
  ]},
  jose: { nombre: "José", parrafos: [
    "Hoy te toca ser José: misericordioso, humilde, el compañero silencioso pero fundamental.",
    "Al principio José no comprendía. Cuestionó y tuvo miedo. Pero Dios se le hizo presente en un sueño, y a partir de ahí no lo dudó. Decidió acompañar a María y ser parte de esta gran obra.",
    "Fijate dónde le habló Dios: en su descanso. José pudo frenar, detenerse, descansar, y en ese lugar encontró la voz de Dios. **¿Cuándo fue la última vez que te detuviste a escuchar?** Quizás lo que estás buscando aparezca cuando bajes el ritmo.",
    "José seguramente no dimensionó el alcance de su sí. Cada decisión le habrá parecido muy difícil o muy grande, pero la enfrentó, y no solo: en familia, con María y con Jesús. Se encargó de que Jesús creciera y aprendiera la vida diaria, el trabajo de la carpintería y el amor de familia, para que después pudiera llevar adelante el plan de Dios.",
    "Hoy José te invita a acompañar desde tu sabiduría y tu mirada. No hace falta hacer ruido para ser fundamental en la vida de otros."
  ]},
  jesus: { nombre: "El Niño Jesús", parrafos: [
    "Hoy te toca ser Jesús. Sí, a vos. Y quizás te cueste sentirte así, pero podés pensar como Él: el que está en el centro de todo.",
    "No es estar en el centro desde el ego, sino desde el ser: ser vos y desde ahí contagiar. Ser esa persona que une, que trae esperanza, que es faro y luz para otros.",
    "**¿Cuántas veces te da miedo ocupar ese lugar?** Miedo de poner tus talentos y tus dones al servicio del otro. Pero a veces te toca estar ahí, y no está mal. Jesús trajo luz, dio vida y sigue dando esperanza al mundo. Desde tu lugar, vos también podés ser constructor de esperanza.",
    "Y fijate cómo eligió venir: como un niño. Frágil, dócil, tierno, simple. No le importaba dónde nacía ni qué iba a comer mañana. Solo importaba ser esa almita que unía y atraía a todos a su alrededor.",
    "Hoy Jesús te invita a dejarte atravesar por la niñez y la simpleza. A volver a ser niño."
  ]},
  burrito: { nombre: "El burrito", parrafos: [
    "Hoy te toca ser el burrito, el que carga y lleva a María.",
    "Quizás últimamente sientas que estás cargando mucho. Pero mirá lo que llevaba el burrito: no cargaba un peso, cargaba la vida. Llevaba a María y a su hijo. Se dispuso a ser instrumento para que las cosas sucedan.",
    "A veces nos toca cargar a otros o cargar situaciones, porque sabemos que el lugar a donde vamos a llegar es para algo grande, para algo bueno.",
    "El burrito no tenía grandes habilidades, pero sí paciencia, paso firme, perseverancia y mucha resistencia. Podía cargar y trepar. Por momentos se empacaba y no respondía, como nos pasa a todos. Pero una vez en movimiento, se dejaba conducir y era fiel a quien lo guiaba. Su rol parece secundario, pero sin él nada de esto hubiera pasado. Fue el puente que llevó a Jesús.",
    "Hoy el burrito te pregunta: **¿qué estás cargando, y hacia dónde te lleva?** Quizás lo que hoy pesa sea justamente lo que te está acercando a algo grande."
  ]},
  angel: { nombre: "El ángel", parrafos: [
    "Hoy te toca ser el ángel: el que trae la buena noticia.",
    "El ángel anunció y dio paso al inicio de toda esta historia. Fue el mensajero que le dijo a María que iba a ser la madre de Jesús y la madre de todos. Es el que está siempre ahí, cuidando, protegiendo y velando, siendo intermediario entre Dios y nosotros.",
    "**¿Cuántas veces te pide la vida que seas vos el que anuncia?** El que está ahí para otros, el que lleva una buena noticia, el que acompaña día a día para que alguien no se sienta solo.",
    "Y también para vos mismo: el ángel te invita a estar atento a lo que Dios te pide y quiere para tu vida.",
    "Pensá en esos momentos de desesperación en los que no sabés para dónde ir. Ahí aparece el ángel, que ilumina y te pasa el mensaje. Hoy podés ser ese ángel para alguien. Y también podés abrirte a escuchar al tuyo."
  ]},
  pastor: { nombre: "El pastor", parrafos: [
    "Hoy te toca ser el pastor, el que guía el rebaño.",
    "El pastor deja todo lo que estaba haciendo y va hacia el pesebre con sus ovejas, porque tiene la certeza de que nació el Rey. Sabe hacia dónde va, y le toca guiar a otros al encuentro de Jesús.",
    "El pastor es servicio y trabajo. Este año te invita a pensar cómo, desde tu labor y tu trabajo de todos los días, podés estar al servicio de los otros. No por obligación, sino porque tenés claro hacia dónde vas: hacia la luz, la esperanza y el amor de Dios.",
    "El pastor vive desde la humildad, la sencillez y a veces la soledad, conectado con la naturaleza y con sus ovejitas. De noche vela por ellas, las observa, espera con paciencia que vayan creciendo. Pero no se queda solo con lo que tiene: es curioso, está atento al llamado y es fiel a él.",
    "Hoy el pastor te pregunta: **¿a quiénes estás guiando, y hacia dónde?**"
  ]},
  estrella: { nombre: "La estrella", parrafos: [
    "Hoy te toca ser la estrella. Pensá en esa noche: los Reyes venían de lejos, los pastores cuidaban sus ovejas en el campo y nadie sabía bien adónde ir. Entonces apareció ella, chiquita en el cielo pero imposible de ignorar, porque su luz nos permite verla. Esa misma luz les marcó el camino hasta Jesús.",
    "Eso hace una estrella: no hace ruido ni ocupa el centro, simplemente brilla. En medio de la noche más cerrada, ese destello alcanza para que entendamos que no todo es oscuro, que podemos aferrarnos a la esperanza.",
    "Muchas veces vivimos a contramano, dejando que el ego conduzca nuestra vida. Ser estrella es dejar que hable lo más verdadero que tenés adentro, tu esencia, tu propia luz, y que eso ilumine también la vida de los que caminan cerca tuyo. No permitas que las cosas mundanas te opaquen.",
    "Que en esta Navidad, mirando el pesebre, puedas mirar alrededor y descubrir quién necesita una señal, una palabra, una presencia. Que puedas poner tus talentos al servicio de otros sin miedo a brillar.",
    "Hoy la estrella te pregunta: **¿a quién podés iluminar?** ¿Qué luz te está guiando a vos? Animate a mirar más allá de lo inmediato y a caminar detrás de lo que de verdad le da sentido a tu vida. Recordá que la estrella nos conduce hacia el Salvador."
  ]},
  rey: { nombre: "Rey Mago", parrafos: REY }
};
