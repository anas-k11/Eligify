"use client";

import { fetchDocuments } from "@/services/fetchDocuments";
import { useRouter } from "next/navigation";
import { useState, useEffect, use } from "react";
import { toast } from "sonner";

export default function SchemeForm({
  initialData = {},
  onSubmit,
  onCancel,
}) {

  const [documents, setDocuments] = useState([]);

  const router = useRouter();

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
    maritalStatus: "",
    occupation: "",
    houseType: "",
    disabilityType: "",
    landholdingLimit: "",
    farmerOnly: false,
    widowOnly: false,
    disabilityRequired: false,
    isActive: true,
    documents: [],
    ...initialData,
  });

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            router.replace("/");
            return;
        }

        const getDocuments = async () => {
            try {
                const data = await fetchDocuments(router);

                if (!data || !Array.isArray(data)) {
                    setDocuments([]);
                    return;
                }

                setDocuments(data);

            } catch (error) {
                toast.error("Failed to load documents.");
            } 
        };

        getDocuments();

    }, []);

    const handleChange = (key, value) => {
      setFormData((prev) => ({ ...prev, [key]: value }));
    };

    const handleSubmit = () => {
      if (!formData.name || !formData.category || !formData.description || !formData.state || !formData.benefitType || !formData.applicationLink) {
        alert("Name, Description, State, Category and ApplicationLink required !");
        return;
      }

      onSubmit(formData);
    };

    const categories = ["AGRICULTURE","EMPLOYMENT","EDUCATION","HEALTH","PENSION","HOUSING","WOMEN_EMPOWERMENT","SOCIAL_WELFARE"];
    const benefits = ["CASH_TRANSFER","SUBSIDY","PENSION","SCHOLARSHIP","LOAN_SUBSIDY"];
    const genders = ["MALE","FEMALE"];
    const castes = ["GENERAL","OBC","SC","ST"];
    const residence = ["RURAL","URBAN"];

    const maritalStatuses = [
      "SINGLE",
      "MARRIED",
      "WIDOWED",
      "DIVORCED",
    ];

    const occupations = [
      "FARMER",
      "LABOURER",
      "STUDENT",
      "SELF_EMPLOYED",
      "GOVERNMENT_EMPLOYEE",
      "PRIVATE_EMPLOYEE",
      "UNEMPLOYED",
    ];

    const houseTypes = [
      "PUCCA",
      "KUTCHA",
      "SEMI_PUCCA",
    ];

    const disabilityTypes = [
      "NONE",
      "PHYSICAL",
      "VISION",
      "HEARING",
      "INTELLECTUAL",
    ];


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
        className={`w-full min-h-36 px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm outline-none resize-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition ${className}`}
      />
    );

    const Select = ({ value, onChange, options, className = "", ...props }) => (
      <select
        {...props}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition ${className}`}
      >
        <option value="">Select</option>

        {options.map((o) => (
          <option key={o} value={o}>
            {o
              .toLowerCase()
              .replaceAll("_", " ")
              .replace(/\b\w/g, (c) => c.toUpperCase())}
          </option>
        ))}
      </select>
    );

    const Checkbox = ({ checked, onChange }) => (
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 rounded border-slate-300 accent-blue-600"
      />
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

      <div className="rounded-3xl border border-slate-200 bg-slate-50/60 p-5 md:p-7">

        <div className="flex items-center justify-between mb-6">

          <div>
            <h3 className="text-base font-semibold text-[#183b5b]">
              Eligibility Criteria
            </h3>

            <p className="text-xs text-slate-500 mt-1">
              Configure who can apply for this scheme
            </p>
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600">
              Minimum Age
            </label>

            <Input
              type="number"
              placeholder="Minimum age"
              value={formData.minAge}
              onChange={(v) => handleChange("minAge", v)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600">
              Maximum Age
            </label>

            <Input
              type="number"
              placeholder="Maximum age"
              value={formData.maxAge}
              onChange={(v) => handleChange("maxAge", v)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600">
              Maximum Income
            </label>

            <Input
              type="number"
              placeholder="Annual income limit"
              value={formData.maxIncome}
              onChange={(v) => handleChange("maxIncome", v)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600">
              Landholding Limit
            </label>

            <Input
              type="number"
              placeholder="Landholding limit"
              value={formData.landholdingLimit}
              onChange={(v) => handleChange("landholdingLimit", v)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600">
              Allowed Gender
            </label>

            <Select
              value={formData.allowedGender}
              onChange={(v) => handleChange("allowedGender", v)}
              options={genders}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600">
              Allowed Caste
            </label>

            <Select
              value={formData.allowedCaste}
              onChange={(v) => handleChange("allowedCaste", v)}
              options={castes}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600">
              Residence Type
            </label>

            <Select
              value={formData.residenceType}
              onChange={(v) => handleChange("residenceType", v)}
              options={residence}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600">
              Education Required
            </label>

            <Select
              value={formData.educationRequired}
              onChange={(v) => handleChange("educationRequired", v)}
              options={[
                "NONE",
                "PRIMARY",
                "SECONDARY",
                "HIGHER_SECONDARY",
                "GRADUATE",
                "POSTGRADUATE",
              ]}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600">
              Marital Status
            </label>

            <Select
              value={formData.maritalStatus}
              onChange={(v) => handleChange("maritalStatus", v)}
              options={maritalStatuses}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600">
              Occupation
            </label>

            <Select
              value={formData.occupation}
              onChange={(v) => handleChange("occupation", v)}
              options={occupations}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600">
              House Type
            </label>

            <Select
              value={formData.houseType}
              onChange={(v) => handleChange("houseType", v)}
              options={houseTypes}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600">
              Disability Type
            </label>

            <Select
              value={formData.disabilityType}
              onChange={(v) => handleChange("disabilityType", v)}
              options={disabilityTypes}
            />
          </div>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">

          <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">

            <Checkbox
              checked={formData.farmerOnly}
              onChange={(v) => handleChange("farmerOnly", v)}
            />

            Farmer Only

          </label>

          <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">

            <Checkbox
              checked={formData.widowOnly}
              onChange={(v) => handleChange("widowOnly", v)}
            />

            Widow Only

          </label>

          <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">

            <Checkbox
              checked={formData.disabilityRequired}
              onChange={(v) =>
                handleChange("disabilityRequired", v)
              }
            />

            Disability Required

          </label>

        </div>

      </div>

      <div className="rounded-3xl border border-slate-200 bg-slate-50/60 p-5 md:p-7">

        <div className="mb-6">

          <h3 className="text-base font-semibold text-[#183b5b]">
            Required Documents
          </h3>

          <p className="text-xs text-slate-500 mt-1">
            Select documents required for this scheme
          </p>

        </div>

        {documents.length === 0 ? (

          <div className="text-sm text-slate-500">
            No documents available
          </div>

          ) : (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

            {documents.map((doc) => {

              const selected = formData.documents?.some(
                (d) => d.documentId === doc.id
              );

              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => {

                    if (selected) {

                      handleChange(
                        "documents",
                        formData.documents.filter(
                          (d) => d.documentId !== doc.id
                        )
                      );

                    } else {

                      handleChange(
                        "documents",
                        [
                          ...(formData.documents || []),
                          { documentId: doc.id }
                        ]
                      );

                    }

                  }}
                  className={`border rounded-xl p-4 transition
                  ${
                    selected
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white border-slate-200"
                  }`}
                >

                  <p className="text-sm font-medium">
                    {doc.name}
                  </p>

                </button>
              );
            })}

            </div>

          )}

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