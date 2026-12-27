function Contacts() {
  return (
    <section className="bg-gray-100 py-20" id="contacts">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-10 text-4xl font-bold">Контакты</h2>

        <div className="grid grid-cols-2 gap-10">
          <div>
            <p className="mb-4">
              <strong>Телефон:</strong>
              <br />
              +7 (950) 687-44-82
            </p>

            <p className="mb-4">
              <strong>Email:</strong>
              <br />
               nanotent@mail.ru
            </p>

            <p>
              <strong>Адрес:</strong>
              <br />
              г. Москва
            </p>
          </div>

          <div className="flex h-80 items-center justify-center rounded-xl bg-gray-300">
            Карта
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contacts;