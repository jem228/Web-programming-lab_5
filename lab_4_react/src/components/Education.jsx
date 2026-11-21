function Education({ theme }) {
  return (
    <section
      className={`mb-5 rounded-[10px] border border-t-[5px] border-t-[#4d76ff] p-5 max-[600px]:p-[15px] ${
        theme === "light"
          ? "border-[#d6dce2] bg-white text-[#1e293b]"
          : "border-[#374151] bg-[#1f2937] text-[#f1f5f9]"
      }`}
    >
      <h2 className="flex items-center justify-center text-[#2948ac]">
        Освіта
      </h2>

      <p><strong>Інститут:</strong> ІКТА</p>

      <p>
        <strong>Кафедра:</strong> Інститут комп'ютерних технологій,
        автоматики та метрології
      </p>

      <p><strong>Академічна група:</strong> КБ-208</p>
    </section>
  );
}

export default Education;