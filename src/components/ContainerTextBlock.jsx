import React from "react";

export default function ContainerTextBlock() {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-slate-900 mb-3">About Our Work</h3>
      <p className="text-slate-600 mb-3">
        We design and build high-quality digital products with a focus on performance and
        usability. Our team uses modern best practices to deliver reliable solutions.
      </p>
      <ul className="list-disc list-inside text-slate-600">
        <li>Scalable architectures</li>
        <li>Performance-first frontends</li>
        <li>Accessible and responsive design</li>
      </ul>
    </div>
  );
}
