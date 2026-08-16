import { useEffect, useState } from "react";
import image from "../assets/BH.png";

export default function AppSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
      <div className="text-center text-white">
        <div className="w-24 h-24 mx-auto mb-6 bg-white rounded-2xl flex items-center justify-center shadow-xl p-3">
          <img
            src={image}
            alt="Open Banking Hub"
            className="w-full h-full object-contain"
          />
        </div>

        <h1 className="text-2xl font-bold">
          Open Banking Hub
        </h1>

        <p className="text-blue-100 mt-2">
          Your Data, Your Control
        </p>

        <div className="mt-6 flex justify-center">
          <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
        </div>
      </div>
    </div>
  );
}