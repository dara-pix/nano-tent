
import hero from "../assets/images/hero.jpg";
function Hero() {
  return (
    <section className="flex min-h-[calc(100vh-80px)] items-center bg-gray-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-12 px-6 py-20">
        <div className="max-w-xl">
          <h1 className="text-5xl font-bold leading-tight">
            Изготовление изделий из ПВХ-тканей
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Производим автотенты, пологи, мягкие окна, гидрополы и другие
            изделия по индивидуальным размерам.
          </p>

          <button className="mt-10 rounded-md bg-yellow-400 px-8 py-4 font-semibold transition hover:bg-yellow-500">
            Рассчитать стоимость
          </button>
        </div>

        <div className="flex h-[500px] w-[500px] items-center justify-center rounded-xl bg-gray-300">
          <img
            src={hero}
            alt="Нано Тент"
            className="h-[500px] w-[500px] rounded-xl object-cover"
            />
        </div>
      </div>
    </section>
  );
}

export default Hero;