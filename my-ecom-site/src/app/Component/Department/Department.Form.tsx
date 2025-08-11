import { IAddress, IContacts } from "@/models/Company";
import { IDepartment } from "@/models/schemas/Department";
import React, { useState, useEffect } from "react";
import AddressForm from "../Details/AddressForm";

const DEPARTMENT_TYPE = [
    "Customer Support Specialist",
    "Delivery & Logistics Worker",
    "Warehouse Operative",
    "Finance & Admin Generalist",
    "Marketing & Content Creator",
    "Product & Inventory Manager",
    "IT & Data Specialist",
    "Regional Operations Lead",
    "Security Personnel",
    "Executive Leader"
] as const;

export default function DepartmentForm(): React.ReactElement {
    // Form state
    const [departmentAddress, setDepartmentAddres] = useState<IAddress>({
        city: "",
        country: "",
        postalCode: "",
        state: "",
        street: ""
    })
    const [formData, setFormData] = useState<Partial<IDepartment>>({
        name: "",
        head: undefined,
        description: "",
        departmentContact: {
            email: "",
            phone: "",
            supportEmail: ""
        },
        headRegion: undefined,
        departmentType: "Customer Support Specialist",
        address: departmentAddress,
        status: "Active"
    });


    // UI state
    const [departmentHeadList, setDepartmentHeadList] = useState<any[]>([]);
    const [showDepartmentHeadList, setShowDepartmentHeadList] = useState(false);
    const [regionList, setRegionList] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    // Fetch department heads and regions on mount
    useEffect(() => {
        // TODO: Implement API calls to fetch department heads and regions
        // setDepartmentHeadList([...]);
        // setRegionList([...]);
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            departmentContact: {
                ...prev.departmentContact,
                [name]: value
            }
        }));
    };

    const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setDepartmentAddres(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleDepartmentHeadSelect = (head: any) => {
        setFormData(prev => ({
            ...prev,
            head: head._id
        }));
        setShowDepartmentHeadList(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // TODO: Implement form submission logic
            console.log("Submitting:", formData);
            // await submitDepartment(formData);
        } catch (error) {
            console.error("Submission error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Department Name */}
                <div className="flex flex-col">
                    <label className="text-pink-600 font-bold mb-1" htmlFor="name">
                        Department Name *
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="p-2 border-zinc-500 border-2 focus:border-pink-600 hover:border-pink-600 rounded outline-none focus:ring-2 focus:ring-pink-600"
                    />
                </div>

                {/* Department Type */}
                <div className="flex flex-col">
                    <label className="text-pink-600 font-bold mb-1" htmlFor="departmentType">
                        Department Type *
                    </label>
                    <select
                        name="departmentType"
                        value={formData.departmentType}
                        onChange={handleInputChange}
                        required
                        className="p-2 border-zinc-500 border-2 focus:border-pink-600 hover:border-pink-600 rounded outline-none focus:ring-2 focus:ring-pink-600"
                    >
                        {DEPARTMENT_TYPE.map((type, index) => (
                            <option key={index} value={type}>
                                {type}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Head Region */}
                <div className="flex flex-col">
                    <label className="text-pink-600 font-bold mb-1" htmlFor="headRegion">
                        Head Region *
                    </label>
                    <select
                        name="headRegion"
                        value={formData.headRegion?.toString() || ""}
                        onChange={handleInputChange}
                        required
                        className="p-2 border-zinc-500 border-2 focus:border-pink-600 hover:border-pink-600 rounded outline-none focus:ring-2 focus:ring-pink-600"
                    >
                        <option value="" disabled>Select a region</option>
                        {regionList.map(region => (
                            <option key={region._id} value={region._id}>
                                {region.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Department Head */}
                <div className="flex flex-col relative">
                    <label className="text-pink-600 font-bold mb-1" htmlFor="departmentHead">
                        Department Head *
                    </label>
                    <input
                        type="text"
                        value={formData.head?.toString() || ""}
                        onFocus={() => setShowDepartmentHeadList(true)}
                        onBlur={() => setTimeout(() => setShowDepartmentHeadList(false), 200)}
                        placeholder="Search department head"
                        className="p-2 border-zinc-500 border-2 focus:border-pink-600 hover:border-pink-600 rounded outline-none focus:ring-2 focus:ring-pink-600"
                    />
                    {showDepartmentHeadList && (
                        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 max-h-60 overflow-auto">
                            {departmentHeadList.map(head => (
                                <div
                                    key={head._id}
                                    className="p-2 hover:bg-gray-100 cursor-pointer"
                                    onClick={() => handleDepartmentHeadSelect(head)}
                                >
                                    {head.name} ({head.email})
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Contact Information */}
                <div className="flex flex-col">
                    <label className="text-pink-600 font-bold mb-1" htmlFor="phone">
                        Phone *
                    </label>
                    <input
                        type="tel"
                        name="phone"
                        value={formData.departmentContact?.phone || ""}
                        onChange={handleContactChange}
                        required
                        className="p-2 border-zinc-500 border-2 focus:border-pink-600 hover:border-pink-600 rounded outline-none focus:ring-2 focus:ring-pink-600"
                    />
                </div>

                <div className="flex flex-col">
                    <label className="text-pink-600 font-bold mb-1" htmlFor="email">
                        Email *
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={formData.departmentContact?.email || ""}
                        onChange={handleContactChange}
                        required
                        className="p-2 border-zinc-500 border-2 focus:border-pink-600 hover:border-pink-600 rounded outline-none focus:ring-2 focus:ring-pink-600"
                    />
                </div>

                <div className="flex flex-col">
                    <label className="text-pink-600 font-bold mb-1" htmlFor="supportEmail">
                        Support Email
                    </label>
                    <input
                        type="email"
                        name="supportEmail"
                        value={formData.departmentContact?.supportEmail || ""}
                        onChange={handleContactChange}
                        className="p-2 border-zinc-500 border-2 focus:border-pink-600 hover:border-pink-600 rounded outline-none focus:ring-2 focus:ring-pink-600"
                    />
                </div>
            </div>

            {/* Address */}
            <div className="mt-4">
                <label className="text-pink-600 font-bold mb-2 block">Address</label>
                <AddressForm
                    city={departmentAddress.city}
                    country={departmentAddress.country}
                    postalCode={departmentAddress.postalCode}
                    state={departmentAddress.state}
                    street={departmentAddress.street}
                    onAddressChange={handleAddressChange}
                />
            </div>

            {/* Description */}
            <div className="flex flex-col mt-4">
                <label className="text-pink-600 font-bold mb-1" htmlFor="description">
                    Description
                </label>
                <textarea
                    name="description"
                    id="description"
                    value={formData.description || ""}
                    onChange={handleInputChange}
                    rows={4}
                    className="p-2 border-zinc-500 border-2 focus:border-pink-600 hover:border-pink-600 rounded outline-none focus:ring-2 focus:ring-pink-600"
                ></textarea>
            </div>

            {/* Submit Button */}
            <div className="mt-6">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="bg-pink-600 text-white px-6 py-2 rounded hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-600 focus:ring-opacity-50 disabled:opacity-50"
                >
                    {isLoading ? "Saving..." : "Save Department"}
                </button>
            </div>
        </form>
    );
}