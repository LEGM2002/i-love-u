const photos = [
  "/gallery1.jpg",
  "/gallery2.jpg",
  "/gallery3.jpg",
  "/gallery4.jpg",
  "/gallery5.jpg",
  "/gallery6.jpg",
  "/gallery7.jpg",
  "/gallery8.jpg",
  "/gallery9.jpg",
  "/gallery10.jpg",
]

export default function Gallery() {
  return (
    <section className="px-6 py-24">
      <h2 className="text-5xl font-cozy-sans text-center mb-12">
        Nuestra galeria
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
        {photos.map((photo, index) => (
          <div key={index} className="bg-white p-3 shadow-lg rotate-[-3deg] hover:rotate-0 transition">
            <img
              src={photo}
              className="aspect-square object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  )
}