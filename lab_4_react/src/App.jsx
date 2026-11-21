import { useEffect, useState } from "react";

import Header from "./components/Header";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Reviews from "./components/Reviews";
import ContactForm from "./components/ContactForm";

function App() {
  const [theme, setTheme] = useState("light");

  // Автоматичне перемикання теми залежно від часу
  useEffect(() => {
    const hour = new Date().getHours();

    if (hour >= 7 && hour < 21) {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  }, []);

  // Ручне перемикання теми
  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === "light" ? "dark" : "light"
    );
  };

  return (
    <div
      className={`min-h-screen p-5 font-[Arial,sans-serif] leading-[1.6] max-[600px]:p-[10px] transition-colors duration-300 ${
        theme === "light"
          ? "bg-[#d6dce2] text-[#1e293b]"
          : "bg-[#111827] text-[#f1f5f9]"
      }`}
    >
      <Header />

      <div className="mb-4 flex justify-end">
        <button
          onClick={toggleTheme}
          className="rounded-lg bg-[#4d76ff] px-4 py-2 text-white hover:bg-[#2948ac]"
        >
          {theme === "light"
            ? "Увімкнути нічну тему"
            : "Увімкнути денну тему"}
        </button>
      </div>

      <main className="mx-auto max-w-[900px]">
        <Education theme={theme} />

        <Experience theme={theme} />

        <Reviews theme={theme}/>

        <ContactForm />

        <section
          className={`mb-5 rounded-[10px] border border-t-[5px] border-t-[#4d76ff] p-5 max-[600px]:p-[15px] ${
            theme === "light"
              ? "border-[#d6dce2] bg-white text-[#1e293b]"
              : "border-[#374151] bg-[#1f2937] text-[#f1f5f9]"
          }`}
        >
          <h2 className="flex items-center justify-center text-[#2948ac]">
            Контакти
          </h2>

          <p>
            GitHub:{" "}
            <a
              href="https://github.com/jem228"
              className="text-[#4d76ff] no-underline hover:underline"
            >
              Мій GitHub
            </a>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;