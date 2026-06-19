const memories = [
  {
    title: "Primeras flores",
    text: "El primer ramo que te dí, la primer y única mujer a la que le he dado flores, derramaste unas cuantas lágrimas cuando te lo dí",
    image: "/memorie8.jpg"
  },
  {
    title: "Primer foto que posteé",
    text: "Fuimos a una cafetería, de las primeras fotos que tenemos (sino es que la primera) y la primera que subí a redes sociales",
    image: "/memorie5.jpg"
  },
  {
    title: "No hace falta mencionarlo",
    text: "Solo tú y yo sabemos qué pasó este día jajaja",
    image: "/memorie4.jpg"
  },
  {
    title: "Primer hija",
    text: "Julia nos unió de nuevo jajaja la amamos tanto aunque esté pelona",
    image: "/memorie7.jpg"
  },
  {
    title: "Primer concierto",
    text: "\"Ya es mañana y no he marcado, y porque yo estoy trabajando para darte todo aquello que mereces todo ello...\"",
    image: "/memorie6.jpg"
  },
  {
    title: "Payasitos",
    text: "Este día te volví a dar flores justo después de tener una date donde nos maquillamos y nos tomamos muchas fotitos",
    image: "/memorie2.jpg"
  },
  {
    title: "De mis fotos favoritas",
    text: "Le tengo gran aprecio a esta foto; elocuencia, felicidad, amor y demás en una sola foto",
    image: "/memorie3.jpg"
  },
  {
    title: "Primer halloween en familia",
    text: "Disfraces improvisados que quedaron muy top, salimos a pedir dulces juntos",
    image: "/memorie1.jpg"
  },
]

export default function Memories() {
  return (
    <section className="px-6 py-24">
      <h2 className="text-5xl font-bold font-cozy-sans text-center mb-12">Nuestros recuerdos</h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {memories.map((memorie, index) => (
          <div key={index} className="bg-white rounded-3xl p-5 shadow-xl hover:-translate-y-2 transition">
            <img
              src={memorie.image}
              className="rounded-2xl h-72 w-full object-cover mb-5"
            />
            <h3 className="text-3xl font-cozy-sans mb-3">
              {memorie.title}
            </h3>
            <p>{memorie.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}