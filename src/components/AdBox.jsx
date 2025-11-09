import { useEffect } from "react";

export default function AdBox() {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.warn("Error cargando anuncio:", e);
    }
  }, []);

  return (
    <div className="absolute top-3 right-3 bg-white/10 rounded-xl p-3 text-xs w-40 h-64 flex items-center justify-center shadow-md backdrop-blur-md">
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-2582339579737268"
        data-ad-slot="1234567890"
        data-ad-format="auto"
        data-full-width-responsive="true"
      ></ins>
    </div>
  );
}
