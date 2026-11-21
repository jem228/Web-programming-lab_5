import { useEffect, useState } from "react";

function Footer() {
  const [systemInfo, setSystemInfo] = useState(null);

  useEffect(() => {
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
      cookiesEnabled: navigator.cookieEnabled,
      online: navigator.onLine,
    };

    localStorage.setItem("systemInfo", JSON.stringify(info));

    const savedInfo = JSON.parse(localStorage.getItem("systemInfo"));
    setSystemInfo(savedInfo);
  }, []);

  return (
    <footer className="mb-0 flex flex-col items-center justify-center gap-2 bg-[#000001] p-[15px] text-white">
      <p>© 2026 Моє резюме</p>

      <h3>Системна інформація</h3>

      {systemInfo && (
        <div className="break-all text-center text-sm">
          <p>Браузер та ОС: {systemInfo.userAgent}</p>
          <p>Платформа: {systemInfo.platform}</p>
          <p>Мова браузера: {systemInfo.language}</p>
          <p>
            Cookies: {systemInfo.cookiesEnabled ? "Увімкнено" : "Вимкнено"}
          </p>
          <p>
            Підключення до інтернету: {systemInfo.online ? "Є" : "Немає"}
          </p>
        </div>
      )}
    </footer>
  );
}

export default Footer;