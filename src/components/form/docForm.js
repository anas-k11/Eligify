"use client";

import { useState } from "react";

const Input = ({ value, onChange, className = "", ...props }) => (
  <input
    {...props}
    value={value || ""}
    onChange={(e) => onChange(e.target.value)}
    className={`w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition ${className}`}
  />
);

const Textarea = ({ value, onChange, className = "", ...props }) => (
  <textarea
    {...props}
    value={value || ""}
    onChange={(e) => onChange(e.target.value)}
    className={`w-full min-h-32 px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm outline-none resize-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition ${className}`}
  />
);

export default function DocumentForm({
  initialData = {},
  onSubmit,
  onCancel,
}) {

  const [docData, setDocData] = useState({
    name: "",
    description: "",
    ...initialData,
  });

  const handleChange = (key, value) => {
    setDocData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = () => {

    if (!docData.name) {
      alert("Document name is required");
      return;
    }

    onSubmit(docData);
  };

  const isEdit = Boolean(initialData?.id);

  return (
    <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] shadow-2xl border border-slate-200">

      <div className="border-b border-slate-200 px-6 md:px-8 py-5">

        <h2 className="text-2xl font-semibold text-[#183b5b]">
          {isEdit ? "Update Document" : "Create Document"}
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          Configure document details for scheme applications
        </p>

      </div>

      <div className="p-6 md:p-8 space-y-8">

        <div className="rounded-3xl border border-slate-200 bg-slate-50/60 p-5 md:p-6">

          <div className="mb-6">

            <h3 className="text-base font-semibold text-[#183b5b]">
              Document Information
            </h3>

            <p className="text-xs text-slate-500 mt-1">
              Add the required document details
            </p>

          </div>

          <div className="space-y-5">

            <div className="space-y-2">

              <label className="text-xs font-medium text-slate-600">
                Document Name
              </label>

              <Input
                placeholder="e.g Aadhaar Card"
                value={docData.name}
                onChange={(v) => handleChange("name", v)}
              />

            </div>

            <div className="space-y-2">

              <label className="text-xs font-medium text-slate-600">
                Description
              </label>

              <Textarea
                placeholder="Describe the purpose of this document..."
                value={docData.description}
                onChange={(v) => handleChange("description", v)}
              />

            </div>

          </div>

        </div>

      </div>

      <div className="border-t border-slate-200 px-6 md:px-8 py-5 flex justify-end gap-4">

        <button
          onClick={onCancel}
          className="px-5 py-2.5 rounded-xl text-sm text-slate-600 hover:bg-slate-100 transition"
        >
          Cancel
        </button>

        <button
          onClick={handleSubmit}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition shadow-sm"
        >
          {isEdit ? "Update Document" : "Create Document"}
        </button>

      </div>

    </div>
  );
}