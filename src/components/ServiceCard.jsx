import React from "react";
export default function ServiceCard({ icon, title, children }) {
  return (
    <div className="p-6 rounded-xl bg-white shadow hover:shadow-lg transition-transform transform hover:-translate-y-1">
      <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-slate-600">{children}</p>
    </div>
  );
}
