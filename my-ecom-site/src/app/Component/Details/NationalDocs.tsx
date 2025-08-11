import React, { useState } from "react";
import { FaPlus, FaEye, FaLink, FaCalendarAlt, FaGlobe, FaIdCard } from "react-icons/fa";
import { FaX } from "react-icons/fa6";
import { motion } from "framer-motion";
import { INationalDocuments } from "@/models/schemas/NationalDocuments";

interface INationalDocumentsProps {
  handleAddNationalDocs: (data: INationalDocuments) => void;
}

const documentTypes = [
  "Passport",
  "Driver's License",
  "National ID",
  "Social Security Card",
  "Voter ID",
  "Birth Certificate",
];

const verificationStatuses = [
  "Pending",
  "Verified",
  "Rejected",
  "Under Review",
  "Expired",
];

export default function NationalDocs({ handleAddNationalDocs }: INationalDocumentsProps): React.ReactElement {
  const [formData, setFormData] = useState({
    name: "",
    documentType: "",
    documentNumber: "",
    issuedDate: "",
    issuedAuthority: "",
    country: "",
    verificationStatus: "",
    documentFileUrl: [] as string[],
    remarks: "",
  });

  const [newUrl, setNewUrl] = useState<string>("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleAddFileUrl = () => {
    if (newUrl.trim() && /^https?:\/\/.+$/.test(newUrl)) {
      setFormData((prev) => ({
        ...prev,
        documentFileUrl: [...prev.documentFileUrl, newUrl],
      }));
      setNewUrl("");
    } else {
      setErrors((prev) => ({ ...prev, newUrl: "Please enter a valid URL" }));
    }
  };

  const handleRemoveFileUrl = (file: string) => {
    setFormData((prev) => ({
      ...prev,
      documentFileUrl: prev.documentFileUrl.filter((url) => url !== file),
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.documentType) newErrors.documentType = "Document type is required";
    if (!formData.documentNumber) newErrors.documentNumber = "Document number is required";
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.verificationStatus) newErrors.verificationStatus = "Verification status is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (validateForm()) {
      setIsSubmitting(true);
      try {
        await handleAddNationalDocs(formData as any);
        setFormData({
          name: "",
          documentType: "",
          documentNumber: "",
          issuedDate: "",
          issuedAuthority: "",
          country: "",
          verificationStatus: "",
          documentFileUrl: [],
          remarks: "",
        });
        setNewUrl("");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-6 bg-white dark:bg-zinc-900  max-w-[700px] mx-auto rounded-xl shadow-lg border border-gray-200"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-pink-600">
          National Document Details
        </h2>
        <p className="text-gray-500 mt-1 text-sm">
          Please fill in all required fields marked with *
        </p>
      </div>

      <div className="space-y-4">
        {/* Name on Document */}
        <div className="grid grid-cols-3 gap-2">
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              Name on Document <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaIdCard className="h-4 w-4 text-gray-400" />
              </div>
              <input
                className={`pl-9 w-full px-3 py-2 rounded-lg border ${errors.name ? "border-red-500" : "border-gray-300"
                  } bg-gray-50 text-gray-900 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all`}
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="John Doe"
              />
            </div>
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          {/* Document Number */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              Document Number <span className="text-red-500">*</span>
            </label>
            <input
              className={`w-full px-3 py-2 rounded-lg border ${errors.documentNumber ? "border-red-500" : "border-gray-300"
                } bg-gray-50 text-gray-900 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all`}
              type="text"
              name="documentNumber"
              value={formData.documentNumber}
              onChange={handleInputChange}
              placeholder="123456789"
            />
            {errors.documentNumber && <p className="text-red-500 text-xs mt-1">{errors.documentNumber}</p>}
          </div>
          {/* Document Type */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              Document Type <span className="text-red-500">*</span>
            </label>
            <select
              className={`w-full px-3 py-2 rounded-lg border ${errors.documentType ? "border-red-500" : "border-gray-300"
                } bg-gray-50 text-gray-900 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all`}
              name="documentType"
              value={formData.documentType}
              onChange={handleInputChange}
            >
              <option value="" disabled className="text-gray-400">
                Select Document Type
              </option>
              {documentTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.documentType && <p className="text-red-500 text-xs mt-1">{errors.documentType}</p>}
          </div>
        </div>


        <div className="grid grid-cols-3 gap-4">
          {/* Verification Status */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              Verification Status <span className="text-red-500">*</span>
            </label>
            <select
              className={`w-full px-3 py-2 rounded-lg border ${errors.verificationStatus ? "border-red-500" : "border-gray-300"
                } bg-gray-50 text-gray-900 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all`}
              name="verificationStatus"
              value={formData.verificationStatus}
              onChange={handleInputChange}
            >
              <option value="" disabled className="text-gray-400">
                Select Status
              </option>
              {verificationStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            {errors.verificationStatus && (
              <p className="text-red-500 text-xs mt-1">{errors.verificationStatus}</p>
            )}
          </div>
          {/* Issued Date */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              Issued Date
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaCalendarAlt className="h-4 w-4 text-gray-400" />
              </div>
              <input
                className="pl-9 w-full px-3 py-2 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all"
                type="date"
                name="issuedDate"
                value={formData.issuedDate}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Country */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              Country
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaGlobe className="h-4 w-4 text-gray-400" />
              </div>
              <input
                className="pl-9 w-full px-3 py-2 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all"
                type="text"
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                placeholder="Country"
              />
            </div>
          </div>
        </div>

        {/* Issued Authority */}
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">
            Issued Authority
          </label>
          <input
            className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all"
            type="text"
            name="issuedAuthority"
            value={formData.issuedAuthority}
            onChange={handleInputChange}
            placeholder="Government of XYZ"
          />
        </div>

        {/* File URLs */}
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">
            Document File URLs
          </label>

          <div className="space-y-2">
            {formData.documentFileUrl.map((file, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg border border-gray-200"
              >
                <div className="flex-1 flex items-center min-w-0">
                  <FaLink className="h-3 w-3 text-gray-500 mr-2 flex-shrink-0" />
                  <a
                    href={file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pink-600 hover:underline truncate text-sm"
                    title={file}
                  >
                    {file}
                  </a>
                </div>
                <div className="flex gap-1">
                  <button
                    type="button"
                    className="p-1 text-pink-600 hover:bg-pink-50 rounded-md transition-colors"
                    onClick={() => window.open(file, "_blank")}
                    title="Preview"
                  >
                    <FaEye className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    className="p-1 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                    onClick={() => handleRemoveFileUrl(file)}
                    title="Remove"
                  >
                    <FaX className="h-3 w-3" />
                  </button>
                </div>
              </motion.div>
            ))}

            <div className="flex gap-2">
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLink className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  className={`pl-9 w-full px-3 py-2 rounded-lg border ${errors.newUrl ? "border-red-500" : "border-gray-300"
                    } bg-gray-50 text-gray-900 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all`}
                  type="url"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="https://example.com/file.pdf"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddFileUrl()}
                />
              </div>
              <button
                type="button"
                className="px-3 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors flex items-center gap-1 text-sm"
                onClick={handleAddFileUrl}
              >
                <FaPlus className="h-3 w-3" />
                <span>Add</span>
              </button>
            </div>
            {errors.newUrl && <p className="text-red-500 text-xs mt-1">{errors.newUrl}</p>}
          </div>
        </div>

        {/* Remarks */}
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">
            Remarks
          </label>
          <textarea
            className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all"
            name="remarks"
            value={formData.remarks}
            onChange={handleInputChange}
            placeholder="Additional notes..."
            rows={3}
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="mt-6 flex justify-end">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-5 py-2.5 bg-pink-600 text-white rounded-lg font-medium shadow hover:bg-pink-700 transition-all"
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </span>
          ) : (
            "Submit Document"
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}