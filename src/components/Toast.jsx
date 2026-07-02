import React, { useEffect } from "react";

const Toast = ({ type = "info", message = "", open = false, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => onClose && onClose(), 4000);
    return () => clearTimeout(t);
  }, [open, onClose]);

  if (!open) return null;

  const base = "max-w-sm w-full shadow-lg rounded-lg pointer-events-auto flex ring-1 ring-black ring-opacity-5";
  const bg =
    type === "success"
      ? "bg-emerald-50 border-emerald-200"
      : type === "error"
      ? "bg-rose-50 border-rose-200"
      : "bg-sky-50 border-sky-200";

  const text =
    type === "success" ? "text-emerald-800" : type === "error" ? "text-rose-800" : "text-sky-800";

  return (
    <div className="fixed z-50 bottom-6 right-6">
      <div className={`${base} ${bg} border p-4`} role="status">
        <div className="flex items-start gap-3">
          <div className={`flex-shrink-0 mt-0.5 ${text}`}>
            {type === "success" ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            ) : type === "error" ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01" />
              </svg>
            )}
          </div>
          <div className="flex-1 pr-2">
            <p className={`font-semibold ${text}`}>{message}</p>
          </div>
          <div className="flex-shrink-0 self-start">
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Toast;
