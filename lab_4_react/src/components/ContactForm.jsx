import { useEffect, useState } from "react";

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-[500px] rounded-xl bg-white p-6 text-[#1e293b] shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#2948ac]">
                Зв'яжіться зі мною
              </h2>

              <button
                onClick={() => setIsOpen(false)}
                className="text-2xl text-gray-500 hover:text-black"
              >
                ×
              </button>
            </div>

            <form
              action="https://formspree.io/f/xwllrdvv"
              method="POST"
              className="flex flex-col gap-3"
            >
              <input
                type="text"
                name="name"
                placeholder="Ваше ім'я"
                required
                className="rounded border p-3"
              />

              <input
                type="email"
                name="email"
                placeholder="Ваш Email"
                required
                className="rounded border p-3"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Ваш телефон"
                className="rounded border p-3"
              />

              <textarea
                name="message"
                placeholder="Ваше повідомлення"
                required
                rows="4"
                className="rounded border p-3"
              />

              <button
                type="submit"
                className="rounded bg-[#4d76ff] p-3 text-white hover:bg-[#2948ac]"
              >
                Надіслати
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ContactForm;