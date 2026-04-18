"use client";

import { useState } from "react";

export default function SchemeForm({
  initialData = {},
  onSubmit,
  onCancel,
}) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    state: "",
    district: "",
    benefitType: "",
    benefitAmount: "",
    maxBenefit: "",
    applicationLink: "",
    minAge: "",
    maxAge: "",
    maxIncome: "",
    allowedGender: "",
    allowedCaste: "",
    residenceType: "",
    educationRequired: "",
    landholdingLimit: "",
    farmerOnly: false,
    widowOnly: false,
    disabilityRequired: false,
    isActive: true,
    ...initialData,
  });

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.category) {
      alert("Name and Category required");
      return;
    }

    onSubmit(formData);
  };

    const categories = ["AGRICULTURE","EDUCATION","HEALTH","PENSION"];
    const benefits = ["CASH_TRANSFER","SUBSIDY","PENSION","SCHOLARSHIP"];
    const genders = ["MALE","FEMALE"];
    const castes = ["GENERAL","OBC","SC","ST"];
    const residence = ["RURAL","URBAN"];

    const Section = ({ title, children }) => (
    <div className="mb-6">
        <h3 className="text-sm font-semibold text-slate-500 mb-3">{title}</h3>
        <div className="grid grid-cols-2 gap-4">{children}</div>
    </div>
    );

    const Input = ({ value, onChange, ...props }) => (
    <input {...props} value={value || ""} onChange={(e) => onChange(e.target.value)} className="border p-2 rounded" />
    );

    const Textarea = ({ value, onChange }) => (
    <textarea value={value || ""} onChange={(e) => onChange(e.target.value)} className="border p-2 rounded col-span-2" />
    );

    const Select = ({ value, onChange, options }) => (
    <select value={value || ""} onChange={(e) => onChange(e.target.value)} className="border p-2 rounded">
        <option value="">Select</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
    );

    const Checkbox = ({ label, checked, onChange }) => (
    <label className="flex items-center gap-2">
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        {label}
    </label>
    );

  return (
  <div className="bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl px-6 md:px-10 py-8 shadow-xl">

    <h2 className="text-2xl font-semibold text-slate-900 mb-10">
      {initialData?.id ? "Edit Scheme" : "Create Scheme"}
    </h2>

    <div className="space-y-12">

      <div>
        <h3 className="text-sm font-semibold text-slate-800 mb-6">
          Basic Information
        </h3>

        <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">

          <div className="space-y-1">
            <label className="text-xs text-slate-500">Name</label>
            <Input
              placeholder="Scheme name"
              value={formData.name}
              onChange={(v) => handleChange("name", v)}
              className="h-11 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-500">Category</label>
            <Select
              placeholder="Select category"
              value={formData.category}
              onChange={(v) => handleChange("category", v)}
              options={categories}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-500">State</label>
            <Input
              placeholder="State"
              value={formData.state}
              onChange={(v) => handleChange("state", v)}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-500">District</label>
            <Input
              placeholder="District"
              value={formData.district}
              onChange={(v) => handleChange("district", v)}
            />
          </div>

          <div className="md:col-span-2 space-y-1">
            <label className="text-xs text-slate-500">Description</label>
            <Textarea
              placeholder="Write a clear and detailed description of the scheme..."
              value={formData.description}
              onChange={(v) => handleChange("description", v)}
              className="min-h-40 resize-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-800 mb-6">
          Benefits
        </h3>

        <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">

          <div className="space-y-1">
            <label className="text-xs text-slate-500">Benefit Type</label>
            <Select
              placeholder="Select benefit type"
              value={formData.benefitType}
              onChange={(v) => handleChange("benefitType", v)}
              options={benefits}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-500">Benefit Amount</label>
            <Input
              type="number"
              placeholder="₹ Amount"
              value={formData.benefitAmount}
              onChange={(v) => handleChange("benefitAmount", v)}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-500">Max Benefit</label>
            <Input
              type="number"
              placeholder="Maximum benefit"
              value={formData.maxBenefit}
              onChange={(v) => handleChange("maxBenefit", v)}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-500">Application Link</label>
            <Input
              placeholder="https://example.com"
              value={formData.applicationLink}
              onChange={(v) => handleChange("applicationLink", v)}
            />
          </div>

        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-800 mb-6">
          Eligibility
        </h3>

        <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">

          <Input placeholder="Min Age" type="number" value={formData.minAge} onChange={(v) => handleChange("minAge", v)} />
          <Input placeholder="Max Age" type="number" value={formData.maxAge} onChange={(v) => handleChange("maxAge", v)} />

          <Input placeholder="Max Income" type="number" value={formData.maxIncome} onChange={(v) => handleChange("maxIncome", v)} />
          <Input placeholder="Landholding Limit" type="number" value={formData.landholdingLimit} onChange={(v) => handleChange("landholdingLimit", v)} />

          <Select placeholder="Gender" value={formData.allowedGender} onChange={(v) => handleChange("allowedGender", v)} options={genders} />
          <Select placeholder="Caste" value={formData.allowedCaste} onChange={(v) => handleChange("allowedCaste", v)} options={castes} />

          <Select placeholder="Residence" value={formData.residenceType} onChange={(v) => handleChange("residenceType", v)} options={residence} />

        </div>

        <div className="flex flex-wrap gap-8 mt-6 text-sm text-slate-600">

          <label className="flex items-center gap-2">
            <Checkbox checked={formData.farmerOnly} onChange={(v) => handleChange("farmerOnly", v)} />
            Farmer Only
          </label>

          <label className="flex items-center gap-2">
            <Checkbox checked={formData.widowOnly} onChange={(v) => handleChange("widowOnly", v)} />
            Widow Only
          </label>

          <label className="flex items-center gap-2">
            <Checkbox checked={formData.disabilityRequired} onChange={(v) => handleChange("disabilityRequired", v)} />
            Disability Required
          </label>

        </div>

      </div>

      <div className="flex items-center gap-3 text-sm text-slate-600">
        <input
          type="checkbox"
          checked={formData.isActive}
          onChange={(e) => handleChange("isActive", e.target.checked)}
        />
        Active Scheme
      </div>

      <div className="flex justify-end gap-4 pt-6">

        <button
          onClick={onCancel}
          className="text-sm text-slate-600 hover:text-slate-900 transition"
        >
          Cancel
        </button>

        <button
          onClick={handleSubmit}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-md text-sm font-medium transition"
        >
          Save Scheme
        </button>

      </div>

    </div>

  </div>
);
}