"use client"; // Required for Next.js App Router if using useRouter

import { INationalDocuments } from "@/models/schemas/NationalDocuments";
import React, { useState } from "react";
import NationalDocs from "./NationalDocs";
import { FaX, FaChevronDown, FaChevronUp, FaEye } from "react-icons/fa6";
import AddressForm from "./AddressForm";
import { motion, AnimatePresence } from "framer-motion";
import SocialMediaForm from "./SocialMediaForm";
import { IPerson } from "@/models/schemas/Person";
import { IAddress, ISocial_Media } from "@/models/Company";
import { useRouter } from "next/navigation";

export default function PersonDetailForm(): React.ReactElement {
  const router = useRouter();
  const departmentOptions = [
    "Customer Support Specialist",
    "Delivery & Logistics Worker",
    "Warehouse Operative",
    "Finance & Admin Generalist",
    "Marketing & Content Creator",
    "Product & Inventory Manager",
    "IT & Data Specialist",
    "Regional Operations Lead",
    "Security Personnel",
    "Executive Leader",
  ] as const; // Type safety for department

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [address, setAddress] = useState<IAddress>({
    street: "",
    city: "",
    state: "",
    country: "",
    postalCode: "",
  });
  const [socialMediaLinks, setSocialMediaLinks] = useState<ISocial_Media>({
    facebook: "",
    twitter: "",
    instagram: "",
    reddit: "",
    tiktok: "",
  });
  const [personDetails, setPersonDetails] = useState<Partial<IPerson>>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: undefined,
    nationality: "",
    dateOfBirth: "",
    nationalDocuments: [],
    imageUrl: "",
  });
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    personal: true,
    address: true,
    documents: true,
    socialMedia: true,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setPersonDetails((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSocialMediaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSocialMediaLinks((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddress((prev) => ({ ...prev, [name]: value }));
    if (errors[`address.${name}`])
      setErrors((prev) => ({ ...prev, [`address.${name}`]: "" }));
  };

  const handleAddDocument = (doc: INationalDocuments) => {
    setPersonDetails((prev) => ({
      ...prev,
      nationalDocuments: [...(prev.nationalDocuments || []), doc],
    }));
    setShowDocumentModal(false);
  };

  const handleRemoveDocument = (documentNumber: string) => {
    setPersonDetails((prev) => ({
      ...prev,
      nationalDocuments: (prev.nationalDocuments || []).filter(
        (doc) => doc.documentNumber !== documentNumber
      ),
    }));
  };

  const handleRemoveImage = () => {
    setPersonDetails((prev) => ({ ...prev, imageUrl: "" }));
  };

  const handleReset = () => {
    setPersonDetails({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      department: undefined,
      nationality: "",
      dateOfBirth: "",
      nationalDocuments: [],
      imageUrl: "",
    });
    setAddress({ street: "", city: "", state: "", country: "", postalCode: "" });
    setSocialMediaLinks({
      facebook: "",
      twitter: "",
      instagram: "",
      reddit: "",
      tiktok: "",
    });
    setErrors({});
    setSubmitError(null);
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!personDetails.firstName?.trim())
      newErrors.firstName = "First name is required";
    if (!personDetails.lastName?.trim())
      newErrors.lastName = "Last name is required";
    if (!personDetails.department)
      newErrors.department = "Department is required";
    if (!personDetails.email?.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personDetails.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (
      personDetails.imageUrl &&
      !/^https?:\/\/.+\..+$/.test(personDetails.imageUrl)
    ) {
      newErrors.imageUrl = "Please enter a valid URL";
    }
    if (!address.street?.trim()) newErrors["address.street"] = "Street is required";
    if (!address.city?.trim()) newErrors["address.city"] = "City is required";
    if (!address.country?.trim())
      newErrors["address.country"] = "Country is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setIsLoading(true);
    setIsSubmitting(true);

    if (!validateForm()) {
      setIsLoading(false);
      setIsSubmitting(false);
      return;
    }

    const submissionData = {
      ...personDetails,
      dateOfBirth: personDetails.dateOfBirth || undefined,
      address,
      socialMediaLinks,
    };

    try {
      const response = await fetch("/api/person", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submissionData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to save person details");
      }

      const data = await response.json();
      console.log("API Response:", data.data); // Debug log
      console.log(data.data)
      const personId = data.data.person?._id || data.id || data._id;
      if (!personId) throw new Error("No person ID in response");
      router.push(`/pages/person/:${personId}`);
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitError(
        error instanceof Error ? error.message : "An unexpected error occurred"
      );
    } finally {
      setIsLoading(false);
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 w-full max-w-5xl mx-auto">
      <AnimatePresence>
        {showDocumentModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          >
            <div className="relative bg-white p-6 rounded-lg shadow-xl w-3/4 max-w-3xl">
              <button
                type="button"
                className="absolute top-4 right-4 p-2 bg-red-600 text-white rounded-full hover:bg-red-700"
                onClick={() => setShowDocumentModal(false)}
                aria-label="Close modal"
              >
                <FaX size={12} />
              </button>
              <NationalDocs handleAddNationalDocs={handleAddDocument} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Person Details</h1>

        {/* Personal Information */}
        <section className="mb-6">
          <div
            className="flex justify-between items-center p-3 bg-gray-100 rounded-t-lg cursor-pointer"
            onClick={() => toggleSection("personal")}
            role="button"
            aria-expanded={expandedSections.personal}
          >
            <h2 className="text-lg font-semibold text-pink-600">
              Personal Information
            </h2>
            {expandedSections.personal ? <FaChevronUp /> : <FaChevronDown />}
          </div>
          <AnimatePresence>
            {expandedSections.personal && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="p-4 border border-gray-200 rounded-b-lg bg-white"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-bold text-pink-600 mb-1"
                    >
                      First Name *
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      name="firstName"
                      value={personDetails.firstName || ""}
                      onChange={handleInputChange}
                      className={`w-full p-2 rounded border ${
                        errors.firstName ? "border-red-500" : "border-gray-300"
                      } bg-gray-50 focus:outline-none focus:ring-2 focus:ring-pink-500`}
                      placeholder="e.g., John"
                      required
                    />
                    {errors.firstName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.firstName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-bold text-pink-600 mb-1"
                    >
                      Last Name *
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      name="lastName"
                      value={personDetails.lastName || ""}
                      onChange={handleInputChange}
                      className={`w-full p-2 rounded border ${
                        errors.lastName ? "border-red-500" : "border-gray-300"
                      } bg-gray-50 focus:outline-none focus:ring-2 focus:ring-pink-500`}
                      placeholder="e.g., Doe"
                      required
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.lastName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-bold text-pink-600 mb-1"
                    >
                      Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={personDetails.email || ""}
                      onChange={handleInputChange}
                      className={`w-full p-2 rounded border ${
                        errors.email ? "border-red-500" : "border-gray-300"
                      } bg-gray-50 focus:outline-none focus:ring-2 focus:ring-pink-500`}
                      placeholder="e.g., john.doe@example.com"
                      required
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-bold text-pink-600 mb-1"
                    >
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={personDetails.phone || ""}
                      onChange={handleInputChange}
                      className="w-full p-2 rounded border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-pink-500"
                      placeholder="e.g., +1 123-456-7890"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="department"
                      className="block text-sm font-bold text-pink-600 mb-1"
                    >
                      Department *
                    </label>
                    <select
                      id="department"
                      name="department"
                      value={personDetails.department || ""}
                      onChange={handleInputChange}
                      className={`w-full p-2 rounded border ${
                        errors.department ? "border-red-500" : "border-gray-300"
                      } bg-gray-50 focus:outline-none focus:ring-2 focus:ring-pink-500`}
                      required
                    >
                      <option value="">Select Department</option>
                      {departmentOptions.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                    {errors.department && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.department}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="nationality"
                      className="block text-sm font-bold text-pink-600 mb-1"
                    >
                      Nationality
                    </label>
                    <input
                      id="nationality"
                      type="text"
                      name="nationality"
                      value={personDetails.nationality || ""}
                      onChange={handleInputChange}
                      className="w-full p-2 rounded border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-pink-500"
                      placeholder="e.g., American"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="dateOfBirth"
                      className="block text-sm font-bold text-pink-600 mb-1"
                    >
                      Date of Birth
                    </label>
                    <input
                      id="dateOfBirth"
                      type="date"
                      name="dateOfBirth"
                      value={personDetails.dateOfBirth || ""}
                      onChange={handleInputChange}
                      className="w-full p-2 rounded border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label
                      htmlFor="imageUrl"
                      className="block text-sm font-bold text-pink-600 mb-1"
                    >
                      Image of Person
                    </label>
                    <div className="flex flex-col gap-2">
                      <input
                        id="imageUrl"
                        type="url"
                        name="imageUrl"
                        value={personDetails.imageUrl || ""}
                        onChange={handleInputChange}
                        className={`w-full p-2 rounded border ${
                          errors.imageUrl ? "border-red-500" : "border-gray-300"
                        } bg-gray-50 focus:outline-none focus:ring-2 focus:ring-pink-500`}
                        placeholder="https://example.com/person.jpg"
                      />
                      {errors.imageUrl && (
                        <p className="text-red-500 text-xs">{errors.imageUrl}</p>
                      )}
                      {personDetails.imageUrl && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex items-center gap-2"
                        >
                          <img
                            src={personDetails.imageUrl}
                            alt="Person"
                            className="h-24 w-auto max-w-full object-contain rounded border border-gray-300"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              window.open(personDetails.imageUrl, "_blank")
                            }
                            className="p-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                            title="Preview Image"
                          >
                            <FaEye />
                          </button>
                          <button
                            type="button"
                            onClick={handleRemoveImage}
                            className="p-2 bg-red-600 text-white rounded hover:bg-red-700"
                            title="Remove Image"
                          >
                            <FaX />
                          </button>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Address */}
        <section className="mb-6">
          <div
            className="flex justify-between items-center p-3 bg-gray-100 rounded-t-lg cursor-pointer"
            onClick={() => toggleSection("address")}
            role="button"
            aria-expanded={expandedSections.address}
          >
            <h2 className="text-lg font-bold text-pink-600">Address</h2>
            {expandedSections.address ? <FaChevronUp /> : <FaChevronDown />}
          </div>
          <AnimatePresence>
            {expandedSections.address && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="p-4 border border-gray-200 rounded-b-lg bg-white"
              >
                <AddressForm
                  city={address.city}
                  state={address.state}
                  street={address.street}
                  postalCode={address.postalCode}
                  country={address.country}
                  onAddressChange={handleAddressChange}
                />
                {errors["address.street"] && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors["address.street"]}
                  </p>
                )}
                {errors["address.city"] && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors["address.city"]}
                  </p>
                )}
                {errors["address.country"] && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors["address.country"]}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Social Media */}
        <section className="mb-6">
          <div
            className="flex justify-between items-center p-3 bg-gray-100 rounded-t-lg cursor-pointer"
            onClick={() => toggleSection("socialMedia")}
            role="button"
            aria-expanded={expandedSections.socialMedia}
          >
            <h2 className="text-lg font-semibold text-pink-600">
              Social Media Links
            </h2>
            {expandedSections.socialMedia ? <FaChevronUp /> : <FaChevronDown />}
          </div>
          <AnimatePresence>
            {expandedSections.socialMedia && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="p-4 border border-gray-200 rounded-b-lg bg-white"
              >
                <SocialMediaForm
                  facebook={socialMediaLinks.facebook}
                  tiktok={socialMediaLinks.tiktok}
                  instagram={socialMediaLinks.instagram}
                  reddit={socialMediaLinks.reddit}
                  twitter={socialMediaLinks.twitter}
                  onSocialMediaAddressChange={handleSocialMediaChange}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* National Documents */}
        <section className="mb-6">
          <div
            className="flex justify-between items-center p-3 bg-gray-100 rounded-t-lg cursor-pointer"
            onClick={() => toggleSection("documents")}
            role="button"
            aria-expanded={expandedSections.documents}
          >
            <h2 className="text-lg font-semibold text-pink-600">
              National Documents
            </h2>
            {expandedSections.documents ? <FaChevronUp /> : <FaChevronDown />}
          </div>
          <AnimatePresence>
            {expandedSections.documents && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="p-4 border border-gray-200 rounded-b-lg bg-white"
              >
                <button
                  type="button"
                  onClick={() => setShowDocumentModal(true)}
                  className="mb-4 p-2 bg-pink-600 text-white rounded hover:bg-pink-700 shadow"
                >
                  Add New Document
                </button>
                {personDetails.nationalDocuments?.length ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {personDetails.nationalDocuments.map((doc, index) => (
                      <div
                        key={doc.documentNumber || index}
                        className="relative bg-gray-50 p-3 rounded border border-gray-200"
                      >
                        <p className="text-sm font-medium text-gray-700">
                          {doc.documentType} - {doc.documentNumber}
                        </p>
                        <p className="text-xs text-gray-500">{doc.name}</p>
                        {doc.documentFileUrl?.[0] && (
                          <img
                            src={doc.documentFileUrl[0] || ""}
                            alt={doc.name}
                            className="mt-2 h-20 w-full object-contain rounded border border-gray-200"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemoveDocument(doc.documentNumber)}
                          className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full hover:bg-red-700"
                          aria-label={`Remove ${doc.documentType}`}
                        >
                          <FaX size={10} />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">
                    No documents added yet
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Submission Error */}
        {submitError && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
            {submitError}
          </div>
        )}

        {/* Form Actions */}
        <div className="flex gap-4">
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 p-3 bg-pink-600 text-white rounded font-semibold shadow hover:bg-pink-700 disabled:bg-pink-400 flex items-center justify-center gap-2"
            disabled={isLoading || isSubmitting}
          >
            {isLoading ? (
              <span className="animate-pulse">
                Saving<span>.</span><span>.</span><span>.</span>
              </span>
            ) : (
              "Save Person Details"
            )}
          </motion.button>
          <motion.button
            type="button"
            onClick={handleReset}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 p-3 bg-gray-500 text-white rounded font-semibold shadow hover:bg-gray-600"
            disabled={isSubmitting}
          >
            Reset Form
          </motion.button>
        </div>
      </div>
    </form>
  );
}