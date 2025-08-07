import React from "react";

export default function ContainerStaticContent() {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm">
      <img
        src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1600&q=80&auto=format&fit=crop"
        alt="static"
        className="w-full h-40 object-cover rounded mb-4"
      />
      <h4 className="text-lg font-semibold text-slate-900">Our Values</h4>
      <p className="text-slate-600 mt-2">
        Integrity, customer-first mindset, and a commitment to continuous improvement.
      </p>
    </div>
  );
}
