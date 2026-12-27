function About() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-2 gap-12 items-center">
        <div className="h-96 bg-gray-200 rounded-lg"></div>

        <div>
          <h2 className="text-4xl font-bold">О компании</h2>

          <p className="mt-6 text-gray-600">
            Компания «Нано Тент» занимается изготовлением изделий из
            ПВХ-ткани. Мы производим тенты, пологи, мягкие окна,
            гидрополы и другие изделия по индивидуальным размерам.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <h3 className="text-2xl font-bold">5+</h3>
              <p>лет опыта</p>
            </div>

            <div className="border rounded-lg p-4">
              <h3 className="text-2xl font-bold">1000+</h3>
              <p>выполненных заказов</p>
            </div>

            <div className="border rounded-lg p-4">
              <h3 className="text-2xl font-bold">100%</h3>
              <p>индивидуальный подход</p>
            </div>

            <div className="border rounded-lg p-4">
              <h3 className="text-2xl font-bold">24/7</h3>
              <p>консультации</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;