function Services() {
const services = [
  {
    title: "Автотенты",
    description: "Изготовление тентов для грузового транспорта",
  },
  {
    title: "Пологи",
    description: "Пологи из ПВХ различных размеров",
  },
  {
    title: "Мягкие окна",
    description: "Для беседок, веранд и террас",
  },
  {
    title: "Гидрополы",
    description: "Прочные ПВХ-полы для шатров",
  },
  {
    title: "Брезенты",
    description: "Защитные укрывные материалы",
  },
  {
    title: "Шторы ПВХ",
    description: "Промышленные и складские шторы",
  },
];
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold mb-10">
        Наши услуги
      </h2>

      <div className="grid grid-cols-3 gap-6">
        {services.map((service) => (
        <div
            key={service.title}
            className="border rounded-xl p-8 min-h-[280px] transition hover:shadow-lg"
        >
            <div className="h-52 rounded-lg bg-gray-200 mb-6"></div>

            <h3 className="text-xl font-semibold">
            {service.title}
            </h3>

            <p className="mt-3 text-gray-600">
            {service.description}
            </p>
        </div>
        ))}
        </div>
    </section>
  );
}

export default Services;