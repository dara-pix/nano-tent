function Gallery() {
  return (
    <section id="gallery" className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold mb-10">
        Наши работы
      </h2>

      <div className="grid grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="aspect-square rounded-xl bg-gray-200"
          ></div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;