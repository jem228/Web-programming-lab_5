function Experience({ theme }) {
  return (
    <>
      <section
        className={`mb-5 rounded-[10px] border border-t-[5px] border-t-[#4d76ff] p-5 max-[600px]:p-[15px] ${
          theme === "light"
            ? "border-[#d6dce2] bg-white text-[#1e293b]"
            : "border-[#374151] bg-[#1f2937] text-[#f1f5f9]"
        }`}
      >
        <h2 className="flex items-center justify-center text-[#2948ac]">
          Досвід роботи
        </h2>

        <p>Маю початковий досвід роботи з такими технологіями:</p>

        <ul>
          <li>HTML</li>
          <li>Python</li>
          <li>C#</li>
          <li>Git</li>
          <li>Visual Studio Code</li>
        </ul>
      </section>

      <section
        className={`mb-5 rounded-[10px] border border-t-[5px] border-t-[#4d76ff] p-5 max-[600px]:p-[15px] ${
          theme === "light"
            ? "border-[#d6dce2] bg-white text-[#1e293b]"
            : "border-[#374151] bg-[#1f2937] text-[#f1f5f9]"
        }`}
      >
        <h2 className="flex items-center justify-center text-[#2948ac]">
          Навички
        </h2>

        <ul>
          <li>Основи програмування</li>
          <li>Робота з базами даних</li>
          <li>Основи веброзробки</li>
          <li>Робота з Git</li>
        </ul>
      </section>
    </>
  );
}

export default Experience;