import { useEffect, useState } from "react";

function Reviews({ theme }) {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/15/comments")
      .then((response) => response.json())
      .then((data) => setComments(data))
      .catch((error) => console.error("Помилка завантаження:", error));
  }, []);

  return (
    <section
      className={`mb-5 rounded-[10px] border border-t-[5px] border-t-[#4d76ff] p-5 ${
        theme === "light"
          ? "border-[#d6dce2] bg-white text-[#1e293b]"
          : "border-[#374151] bg-[#1f2937] text-[#f1f5f9]"
      }`}
    >
      <h2 className="mb-4 text-center text-[#2948ac]">
        Відгуки
      </h2>

      <div className="grid grid-cols-1 gap-4">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className={`rounded-lg border p-4 ${
              theme === "light"
                ? "border-[#d6dce2] bg-white"
                : "border-[#374151] bg-[#111827]"
            }`}
          >
            <h3 className="font-bold text-[#2948ac]">
              {comment.name}
            </h3>

            <p
              className={`text-sm ${
                theme === "light" ? "text-gray-500" : "text-gray-400"
              }`}
            >
              {comment.email}
            </p>

            <p
              className={`mt-2 ${
                theme === "light" ? "text-[#1e293b]" : "text-[#f1f5f9]"
              }`}
            >
              {comment.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;