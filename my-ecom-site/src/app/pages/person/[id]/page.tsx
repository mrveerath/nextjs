"use client";

import React, { useState, useEffect, useRef } from "react";
import { redirect, useParams, useRouter } from "next/navigation";
import NationalDocs from "@/app/Component/Details/NationalDocs";
import NationalDocumentCard from "@/app/Component/Fields/NationalDocumentCard";
import { FaBars, FaRecycle, FaTrash, FaX, FaPlus } from "react-icons/fa6";
import { FaDotCircle, FaEdit, FaHamburger } from "react-icons/fa";
import AddressForm from "@/app/Component/Details/AddressForm";

interface PersonDetails {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  department: string;
  nationality?: string;
  dateOfBirth?: string;
  imageUrl?: string;
  address: {
    street: string;
    city: string;
    state?: string;
    country: string;
    postalCode?: string;
  };
  socialMediaLinks: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    reddit?: string;
    tiktok?: string;
  };
  nationalDocuments: Array<{
    _id: string;
    documentType: string;
    documentNumber: string;
    name: string;
    documentFileUrl?: string[];
    issuedDate?: string;
  }>;
}

export default function PersonDetailPage() {
  const { id } = useParams();
  const [showEditAddressForm, setShowEditAddressForm] = useState<boolean>(false);
  const [person, setPerson] = useState<PersonDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [personDocs, setPersonDocs] = useState<any>([]);
  const [showPersonalDetailControls, setShowPersonalDetailControls] = useState<boolean>(false);
  const personalDetailControlRef = useRef<HTMLDivElement>(null);
  const [showDeletePersonModal, setShowDeletePersonModal] = useState<boolean>(false);
  const [updatePersonalDetailForm, setUpdatePersonalDetailForm] = useState<boolean>(false);
  const [updateDetails, setUpdateDetails] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    nationality: "",
    dateOfBirth: ""
  });
  const [updatedAddress, setUpdatedAddress] = useState({
    city: "",
    country: "",
    postalCode: "",
    state: "",
    street: "",
  });
  const [showAddDocumentModal, setShowAddDocumentModal] = useState(false);

  const router = useRouter();

  // Fetch User Detail
  useEffect(() => {
    const fetchPersonDetails = async () => {
      try {
        const response = await fetch(`/api/person/${id}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        if (!response.ok) {
          throw new Error("Failed to fetch person details");
        }
        const { data } = await response.json();
        setPerson(data);
        setUpdateDetails({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone || "",
          department: data.department,
          nationality: data.nationality || "",
          dateOfBirth: data.dateOfBirth || ""
        });
        setUpdatedAddress({
          city: data.address.city,
          country: data.address.country,
          postalCode: data.address.postalCode || "",
          state: data.address.state || "",
          street: data.address.street,
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPersonDetails();
    }
  }, [id]);

  const handleUpdatedPersonalDetails = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUpdateDetails((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Delete national document
  const handleDeleteNationalDocs = async (docId: string) => {
    if (confirm("Are you sure you want to delete this document?")) {
      try {
        const response = await fetch(`/api/person/nationalDocument/${docId}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ userId: id })
        });
        if (!response.ok) throw new Error("Failed to delete document");
        setPersonDocs(personDocs.filter((doc: any) => doc._id !== docId));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to delete document");
      }
    }
  };

  // Add national document
  const handleAddDocument = async (newDocument) => {
    try {
      const response = await fetch(`/api/person/nationalDocument/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({newDocument}),
      });
      if (!response.ok) throw new Error("Failed to add document");
      const { document } = await response.json();
      setPersonDocs([...personDocs, document]);
      setShowAddDocumentModal(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add document");
    }
  };

  // Delete profile
  const handleDeleteProfile = async () => {
    try {
      const response = await fetch(`/api/person/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Failed to delete profile");
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete profile");
    }
  };

  // Update profile
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`/api/person/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          { data: updateDetails, updateType: "personalDetail" }
        ),
      });
      if (!response.ok) throw new Error("Failed to update profile");
      console.log(updateDetails)
      setPerson((prev: any) => ({ ...prev, ...updateDetails }));
      setUpdatePersonalDetailForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update profile");
    }
  };

  // Update address
  const handleUpdateAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`/api/person/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ updateType: "address", data: updatedAddress }),
      });
      if (!response.ok) throw new Error("Failed to update address");
      setPerson(prev => prev ? { ...prev, address: updatedAddress } : null);
      setShowEditAddressForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update address");
    }
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUpdatedAddress((prev) => ({
      ...prev,
      [name]: value
    }));
  };
;

  // Get national documents
  useEffect(() => {
    const fetchNationalDocuments = async (docsId: string) => {
      try {
        const response = await fetch(`/api/person/nationalDocument/${docsId}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        if (!response.ok) {
          throw new Error("Failed to fetch person Document Details");
        }
        const { data } = await response.json();
        setPersonDocs(prev => [...prev, data]);
      } catch (error) {
        console.log(error);
      }
    };

    if (person?.nationalDocuments?.length > 0) {
      setPersonDocs([]); // Clear existing docs before fetching new ones
      person.nationalDocuments.forEach(docs => {
        // console.log(docs)
        fetchNationalDocuments(docs);
      });
    }
  }, [person]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-500">
        <p>{error}</p>
        <button
          onClick={() => router.push("/")}
          className="mt-4 px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700"
        >
          Back to Home
        </button>
      </div>
    );
  }

  if (!person) {
    return (
      <div className="p-6 text-center">
        <p>Person not found</p>
        <button
          onClick={() => router.push("/")}
          className="mt-4 px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Delete Confirmation Modal */}
      {showDeletePersonModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Delete Person</h1>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this person? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setShowDeletePersonModal(false)}
                className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteProfile}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Update Personal Details Modal */}
      {updatePersonalDetailForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-2xl font-bold text-pink-600">Update Personal Details</h1>
              <button
                onClick={() => setUpdatePersonalDetailForm(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaX className="text-xl" />
              </button>
            </div>

            <form onSubmit={handleUpdateProfile}>
              <div className="space-y-4">
                {Object.entries(updateDetails).map(([key, value]) => (
                  <div key={key} className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700 capitalize">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </label>
                    <input
                      type={key === 'dateOfBirth' ? 'date' : 'text'}
                      onChange={handleUpdatedPersonalDetails}
                      name={key}
                      value={value}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                      placeholder={key.replace(/([A-Z])/g, ' $1')}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setUpdatePersonalDetailForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Document Modal */}
      {showAddDocumentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className=" relative rounded-lg shadow-xl p-6 ">
            <button
              onClick={() => setShowAddDocumentModal(false)}
              className=" bg-pink-600 p-2 absolute rounded text-white dark:text-zinc-900 right-6"
            >
              <FaX className="text-xl" />
            </button>

            <NationalDocs handleAddNationalDocs={handleAddDocument} />
          </div>
        </div>
      )}

      {/* Edit Address Modal */}
      {showEditAddressForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <div className="flex justify-between  items-center mb-4">
              <h1 className="text-2xl font-bold text-pink-600">Update Address</h1>
              <button
                onClick={() => setShowEditAddressForm(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaX className="text-xl" />
              </button>
            </div>

            <form onSubmit={handleUpdateAddress}>
              <AddressForm
                city={updatedAddress.city}
                country={updatedAddress.country}
                onAddressChange={handleAddressChange}
                postalCode={updatedAddress.postalCode}
                state={updatedAddress.state}
                street={updatedAddress.street}
              />

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowEditAddressForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700"
                >
                  Update Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Main Profile Content */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-6 text-white">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold">
                  {person.firstName} {person.lastName}
                </h1>
                <p className="text-pink-100">{person.department}</p>
              </div>
              <div className="relative">
                <button
                  onClick={() => setShowPersonalDetailControls(!showPersonalDetailControls)}
                  className="p-2 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors"
                >
                  {!showPersonalDetailControls ? <FaBars className="text-xl" /> : <FaX className="text-xl" />}
                </button>

                {showPersonalDetailControls && (
                  <div
                    ref={personalDetailControlRef}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10"
                  >
                    <button
                      onClick={() => setUpdatePersonalDetailForm(true)}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    >
                      <FaEdit className="mr-2 text-pink-600" />
                      Edit Profile
                    </button>
                    <button
                      onClick={() => setShowDeletePersonModal(true)}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    >
                      <FaTrash className="mr-2 text-red-600" />
                      Delete Profile
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Profile Body */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Column - Personal Info */}
            <div className="md:col-span-1 space-y-6">
              {/* Profile Image */}
              {person.imageUrl && (
                <div className="flex justify-center">
                  <div className="relative">
                    <img
                      src={person.imageUrl}
                      alt={`${person.firstName} ${person.lastName}`}
                      className="h-40 w-40 rounded-full object-cover border-4 border-white shadow"
                    />
                    <button className="absolute bottom-2 right-2 bg-pink-600 text-white p-2 rounded-full hover:bg-pink-700">
                      <FaEdit className="text-sm" />
                    </button>
                  </div>
                </div>
              )}

              {/* Contact Info */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h2 className="text-lg font-semibold text-pink-600 mb-3 border-b pb-2">Contact Information</h2>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium">{person.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="font-medium">{person.phone || "Not provided"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Nationality</p>
                    <p className="font-medium">{person.nationality || "Not provided"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Date of Birth</p>
                    <p className="font-medium">
                      {person.dateOfBirth ? new Date(person.dateOfBirth).toLocaleDateString() : "Not provided"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="md:col-span-2 space-y-6">
              {/* Address Section */}
              <div className="bg-gray-50 p-4 rounded-lg relative">
                <div className="flex justify-between items-center mb-3">
                  <h2 className="text-lg font-semibold text-pink-600 border-b pb-2">Address</h2>
                  <button
                    onClick={() => setShowEditAddressForm(true)}
                    className="text-pink-600 hover:text-pink-800"
                  >
                    <FaEdit />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Street</p>
                    <p className="font-medium">{person.address.street}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">City</p>
                    <p className="font-medium">{person.address.city}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">State/Province</p>
                    <p className="font-medium">{person.address.state || "Not provided"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Postal Code</p>
                    <p className="font-medium">{person.address.postalCode || "Not provided"}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-sm text-gray-500">Country</p>
                    <p className="font-medium">{person.address.country}</p>
                  </div>
                </div>
              </div>

              {/* Documents Section */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-3">
                  <h2 className="text-lg font-semibold text-pink-600 border-b pb-2">National Documents</h2>
                  <button
                    onClick={() => setShowAddDocumentModal(true)}
                    className="flex items-center text-sm bg-pink-600 text-white px-3 py-1 rounded hover:bg-pink-700"
                  >
                    <FaPlus className="mr-1" /> Add Document
                  </button>
                </div>

                {personDocs.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4">
                    {personDocs.map((doc, index) => (
                      <div key={index} className="relative bg-white p-4 rounded-lg border-gray-200">
                        <NationalDocumentCard document={doc} handleDelete={() => handleDeleteNationalDocs(doc._id)} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>No documents available</p>
                    <button
                      onClick={() => setShowAddDocumentModal(true)}
                      className="mt-2 text-sm text-pink-600 hover:text-pink-800"
                    >
                      Add your first document
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}