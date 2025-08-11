import { C_Contract_Detail } from "@/models/schemas/Carrier";
import { IPerson } from "@/models/schemas/Person";
import {
    I_Supplier_Certification,
    ISupplier,
    S_Risk_Assesment,
    S_Supplier_Products,
} from "@/models/schemas/Supplier";
import React, { useState } from "react";
import {
    FaPlus,
    FaTrash,
    FaEdit,
    FaFileContract,
    FaCertificate,
    FaBoxes,
    FaChartLine,
    FaUser,
} from "react-icons/fa";
import { FaX } from "react-icons/fa6";
import { dummyPersons } from "./lll"; // Assuming this is where dummyPersons is defined

export default function SupplierForm(): React.ReactElement {
    // Constants
    const REGIONS = ["North America", "South America", "Europe", "Asia", "Africa", "Middle East", "Oceania"];
    const SUPPLIER_TYPES = ["Manufacturer", "Distributor", "Wholesaler", "Other"];
    const PAYMENT_TERMS = ["Net 30", "Net 60", "Prepaid", "COD", "Custom"];
    const RISK_LEVELS = ["high", "medium", "low"];

    // State
    const [supplierContracts, setSupplierContracts] = useState<C_Contract_Detail[]>([]);
    const [supplierProducts, setSupplierProducts] = useState<S_Supplier_Products[]>([]);
    const [supplierPerson, setSupplierPerson] = useState<Partial<IPerson>>({});
    const [supplyingRegions, setSupplyingRegions] = useState<string[]>([]);
    const [supplierCertifications, setSupplierCertifications] = useState<I_Supplier_Certification[]>([]);
    const [supplierCertification, setSupplierCertification] = useState<I_Supplier_Certification>({
        certificateName: "",
        certificateNumber: "",
        issuedDate: new Date(),
        expiryDate: new Date(),
    });
    const [supplierProduct, setSupplierProduct] = useState<S_Supplier_Products>({
        productName: "",
        unitPrice: 0,
        minimumOrderQuantity: 0,
        totalOrderQuantity: 0,
        productDescription: "",
    });
    const [riskAssessment, setRiskAssessment] = useState<S_Risk_Assesment>({
        financialStability: "high",
        geopoliticalRisk: "high",
        lastEvaluated: new Date(),
    });
    const [supplierDetails, setSupplierDetails] = useState<Partial<ISupplier>>({
        name: "",
        supplierType: "Other",
        person: supplierPerson?._id,
        products: supplierProducts,
        certifications: supplierCertifications,
        paymentTerms: "",
        regionsServed: supplyingRegions,
        isActive: true,
        totalOrders: 0,
        totalSpend: 0,
    });
    const [supplierContract, setSupplierContract] = useState<C_Contract_Detail>({
        startDate: new Date(),
        endDate: new Date(),
        terms: "",
        negotiatedRates: true,
        documentUrl: [],
        renewalTerms: "",
    });
    const [activeTab, setActiveTab] = useState<
        "details" | "products" | "contracts" | "certifications" | "risk" | "person"
    >("details");
    const [showModal, setShowModal] = useState<"product" | "contract" | "certification" | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [personQuery, setPersonQuery] = useState<string>("");
    const [filteredPersons, setFilteredPersons] = useState<IPerson[]>(dummyPersons);
    const [showPersonList, setShowPersonList] = useState<boolean>(false);

    // Handlers
    const handleRiskAssessment = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setRiskAssessment((prev) => ({ ...prev, [name]: value }));
    };

    const handleChangeSupplierCertification = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setSupplierCertification((prev) => ({ ...prev, [name]: value }));
    };

    const handleAddSupplierCertification = () => {
        if (!supplierCertification.certificateName || !supplierCertification.certificateNumber) {
            setErrors((prev) => ({
                ...prev,
                certificateName: !supplierCertification.certificateName ? "Certificate name is required" : "",
                certificateNumber: !supplierCertification.certificateNumber ? "Certificate number is required" : "",
            }));
            return;
        }
        setSupplierCertifications((prev) => [...prev, supplierCertification]);
        setSupplierCertification({
            certificateName: "",
            certificateNumber: "",
            issuedDate: new Date(),
            expiryDate: new Date(),
        });
        setShowModal(null);
        setErrors({});
    };

    const handleRemoveSupplierCertification = (certificateNumber: string) => {
        setSupplierCertifications((prev) => prev.filter((cert) => cert.certificateNumber !== certificateNumber));
    };

    const handleChangeSupplierDetail = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setSupplierDetails((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const handleToggleRegions = (e: React.ChangeEvent<HTMLInputElement>) => {
        const region = e.target.name;
        setSupplyingRegions((prev) =>
            prev.includes(region) ? prev.filter((reg) => reg !== region) : [...prev, region]
        );
    };

    const handleChangeSupplierProduct = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setSupplierProduct((prev) => ({
            ...prev,
            [name]: name.includes("Price") || name.includes("Quantity") ? Number(value) : value,
        }));
    };

    const handleAddSupplierProduct = () => {
        if (!supplierProduct.productName || supplierProduct.unitPrice <= 0) {
            setErrors((prev) => ({
                ...prev,
                productName: !supplierProduct.productName ? "Product name is required" : "",
                unitPrice: supplierProduct.unitPrice <= 0 ? "Unit price must be greater than 0" : "",
            }));
            return;
        }
        setSupplierProducts((prev) => [...prev, supplierProduct]);
        setSupplierProduct({
            productName: "",
            unitPrice: 0,
            minimumOrderQuantity: 0,
            totalOrderQuantity: 0,
            productDescription: "",
        });
        setShowModal(null);
        setErrors({});
    };

    const handleRemoveSupplierProduct = (productName: string) => {
        setSupplierProducts((prev) => prev.filter((prod) => prod.productName !== productName));
    };

    const handleSupplierContractDetails = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value, type } = e.target;
        setSupplierContract((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
        }));
    };

    const handleAddSupplierContract = () => {
        if (!supplierContract.terms) {
            setErrors((prev) => ({ ...prev, terms: "Contract terms are required" }));
            return;
        }
        setSupplierContracts((prev) => [...prev, supplierContract]);
        setSupplierContract({
            startDate: new Date(),
            endDate: new Date(),
            terms: "",
            negotiatedRates: true,
            documentUrl: [],
            renewalTerms: "",
        });
        setShowModal(null);
        setErrors({});
    };

    const handleRemoveSupplierContract = (terms: string) => {
        setSupplierContracts((prev) => prev.filter((cont) => cont.terms !== terms));
    };

    const handlePersonSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value;
        setPersonQuery(query);
        if (query.length === 0) {
            setFilteredPersons(dummyPersons);
        } else {
            const filtered = dummyPersons.filter(
                (p) =>
                    `${p.firstName} ${p.lastName}`.toLowerCase().includes(query.toLowerCase()) ||
                    p.email.toLowerCase().includes(query.toLowerCase())
            );
            setFilteredPersons(filtered);
        }
        setShowPersonList(true);
    };

    const handleSelectPerson = (person: IPerson) => {
        setSupplierPerson(person);
        console.log(person)
        setSupplierDetails((prev) => ({ ...prev, person: person._id }));
        setPersonQuery(`${person.firstName} ${person.lastName}`);
        setShowPersonList(false);
        setErrors((prev) => ({ ...prev, person: "" }));
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        if (!supplierDetails.name) newErrors.name = "Supplier name is required";
        if (!supplierDetails.supplierType) newErrors.supplierType = "Supplier type is required";
        if (!supplierDetails.person) newErrors.person = "A contact person is required";
        if (!supplierDetails.paymentTerms) newErrors.paymentTerms = "Payment terms are required";
        if (supplyingRegions.length === 0) newErrors.regionsServed = "At least one region must be selected";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        const completeSupplierData: ISupplier = {
            ...supplierDetails,
            regionsServed: supplyingRegions,
            products: supplierProducts,
            certifications: supplierCertifications,
            contractDetails: supplierContracts[0], // Assuming one contract for simplicity
            riskAssessment,
            createdAt: new Date(),
            updatedAt: new Date(),
            isActive: true,
            totalOrders: 0,
            totalSpend: 0,
        } as ISupplier;
        console.log("Submitting supplier data:", completeSupplierData);
        // Add your API submission logic here
    };

    // Modal components
    const renderModal = () => {
        if (!showModal) return null;

        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                <div className="bg-white dark:bg-zinc-800 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-pink-600">
                            {showModal === "product" && "Add Product"}
                            {showModal === "contract" && "Add Contract"}
                            {showModal === "certification" && "Add Certification"}
                        </h3>
                        <button onClick={() => setShowModal(null)} className="text-zinc-500 hover:text-zinc-700">
                            <FaX />
                        </button>
                    </div>

                    {showModal === "product" && (
                        <div className="space-y-4">
                            {errors.productName && <p className="text-red-500 text-sm">{errors.productName}</p>}
                            {errors.unitPrice && <p className="text-red-500 text-sm">{errors.unitPrice}</p>}
                            <div className="grid grid-cols-2 gap-4">
                                {Object.entries(supplierProduct).map(([key, value]) => {
                                    if (key === "productDescription") return null;
                                    return (
                                        <div key={key} className="flex flex-col">
                                            <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300 capitalize">
                                                {key.replace(/([A-Z])/g, " $1").trim()}
                                            </label>
                                            <input
                                                type={typeof value === "number" ? "number" : "text"}
                                                name={key}
                                                value={value}
                                                onChange={handleChangeSupplierProduct}
                                                className="p-2 border rounded mt-1 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                                            />
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                                    Product Description
                                </label>
                                <textarea
                                    name="productDescription"
                                    value={supplierProduct.productDescription}
                                    onChange={handleChangeSupplierProduct}
                                    className="p-2 border rounded mt-1 h-32 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                                />
                            </div>
                            <div className="flex justify-end gap-2">
                                <button
                                    onClick={() =>
                                        setSupplierProduct({
                                            productName: "",
                                            unitPrice: 0,
                                            minimumOrderQuantity: 0,
                                            totalOrderQuantity: 0,
                                            productDescription: "",
                                        })
                                    }
                                    className="px-4 py-2 border rounded text-zinc-700 hover:bg-zinc-50"
                                >
                                    Reset
                                </button>
                                <button
                                    onClick={handleAddSupplierProduct}
                                    className="px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700"
                                >
                                    Add Product
                                </button>
                            </div>
                        </div>
                    )}

                    {showModal === "contract" && (
                        <div className="space-y-4">
                            {errors.terms && <p className="text-red-500 text-sm">{errors.terms}</p>}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex flex-col">
                                    <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                                        Start Date
                                    </label>
                                    <input
                                        type="date"
                                        name="startDate"
                                        value={supplierContract.startDate.toISOString().split("T")[0]}
                                        onChange={handleSupplierContractDetails}
                                        className="p-2 border rounded mt-1 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                                        End Date
                                    </label>
                                    <input
                                        type="date"
                                        name="endDate"
                                        value={supplierContract.endDate.toISOString().split("T")[0]}
                                        onChange={handleSupplierContractDetails}
                                        className="p-2 border rounded mt-1 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                                    />
                                </div>
                                <div className="flex flex-col col-span-2">
                                    <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                                        Terms
                                    </label>
                                    <textarea
                                        name="terms"
                                        value={supplierContract.terms}
                                        onChange={handleSupplierContractDetails}
                                        className="p-2 border rounded mt-1 h-32 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                                    />
                                </div>
                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        name="negotiatedRates"
                                        checked={supplierContract.negotiatedRates}
                                        onChange={handleSupplierContractDetails}
                                        className="mr-2 text-pink-600 focus:ring-pink-500"
                                    />
                                    <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                                        Negotiated Rates
                                    </label>
                                </div>
                            </div>
                            <div className="flex justify-end gap-2">
                                <button
                                    onClick={() =>
                                        setSupplierContract({
                                            startDate: new Date(),
                                            endDate: new Date(),
                                            terms: "",
                                            negotiatedRates: true,
                                            documentUrl: [],
                                            renewalTerms: "",
                                        })
                                    }
                                    className="px-4 py-2 border rounded text-zinc-700 hover:bg-zinc-50"
                                >
                                    Reset
                                </button>
                                <button
                                    onClick={handleAddSupplierContract}
                                    className="px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700"
                                >
                                    Add Contract
                                </button>
                            </div>
                        </div>
                    )}

                    {showModal === "certification" && (
                        <div className="space-y-4">
                            {errors.certificateName && (
                                <p className="text-red-500 text-sm">{errors.certificateName}</p>
                            )}
                            {errors.certificateNumber && (
                                <p className="text-red-500 text-sm">{errors.certificateNumber}</p>
                            )}
                            <div className="grid grid-cols-2 gap-4">
                                {Object.entries(supplierCertification).map(([key, value]) => (
                                    <div key={key} className="flex flex-col">
                                        <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300 capitalize">
                                            {key.replace(/([A-Z])/g, " $1").trim()}
                                        </label>
                                        <input
                                            type={key.includes("Date") ? "date" : "text"}
                                            name={key}
                                            value={
                                                key.includes("Date")
                                                    ? (value as Date).toISOString().split("T")[0]
                                                    : (value as string)
                                            }
                                            onChange={handleChangeSupplierCertification}
                                            className="p-2 border rounded mt-1 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                                        />
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-end gap-2">
                                <button
                                    onClick={() =>
                                        setSupplierCertification({
                                            certificateName: "",
                                            certificateNumber: "",
                                            issuedDate: new Date(),
                                            expiryDate: new Date(),
                                        })
                                    }
                                    className="px-4 py-2 border rounded text-zinc-700 hover:bg-zinc-50"
                                >
                                    Reset
                                </button>
                                <button
                                    onClick={handleAddSupplierCertification}
                                    className="px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700"
                                >
                                    Add Certification
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    // Main form render
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold text-pink-600 mb-6">Supplier Registration</h1>

            {/* Navigation Tabs */}
            <div className="flex border-b mb-6">
                <button
                    onClick={() => setActiveTab("details")}
                    className={`px-4 py-2 font-medium ${
                        activeTab === "details"
                            ? "text-pink-600 border-b-2 border-pink-600"
                            : "text-zinc-500"
                    }`}
                >
                    Basic Details
                </button>
                <button
                    onClick={() => setActiveTab("person")}
                    className={`px-4 py-2 font-medium flex items-center gap-2 ${
                        activeTab === "person"
                            ? "text-pink-600 border-b-2 border-pink-600"
                            : "text-zinc-500"
                    }`}
                >
                    <FaUser /> Person
                </button>
                <button
                    onClick={() => setActiveTab("products")}
                    className={`px-4 py-2 font-medium flex items-center gap-2 ${
                        activeTab === "products"
                            ? "text-pink-600 border-b-2 border-pink-600"
                            : "text-zinc-500"
                    }`}
                >
                    <FaBoxes /> Products
                </button>
                <button
                    onClick={() => setActiveTab("contracts")}
                    className={`px-4 py-2 font-medium flex items-center gap-2 ${
                        activeTab === "contracts"
                            ? "text-pink-600 border-b-2 border-pink-600"
                            : "text-zinc-500"
                    }`}
                >
                    <FaFileContract /> Contracts
                </button>
                <button
                    onClick={() => setActiveTab("certifications")}
                    className={`px-4 py-2 font-medium flex items-center gap-2 ${
                        activeTab === "certifications"
                            ? "text-pink-600 border-b-2 border-pink-600"
                            : "text-zinc-500"
                    }`}
                >
                    <FaCertificate /> Certifications
                </button>
                <button
                    onClick={() => setActiveTab("risk")}
                    className={`px-4 py-2 font-medium flex items-center gap-2 ${
                        activeTab === "risk" ? "text-pink-600 border-b-2 border-pink-600" : "text-zinc-500"
                    }`}
                >
                    <FaChartLine /> Risk Assessment
                </button>
            </div>

            {/* Form Content */}
            <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-800 rounded-lg shadow p-6">
                {activeTab === "details" && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                                    Supplier Name *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={supplierDetails.name || ""}
                                    onChange={handleChangeSupplierDetail}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                                    required
                                />
                                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                                    Supplier Type *
                                </label>
                                <select
                                    name="supplierType"
                                    value={supplierDetails.supplierType || ""}
                                    onChange={handleChangeSupplierDetail}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                                    required
                                >
                                    <option value="" disabled>
                                        Select Supplier Type
                                    </option>
                                    {SUPPLIER_TYPES.map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                                {errors.supplierType && (
                                    <p className="text-red-500 text-sm mt-1">{errors.supplierType}</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-2">
                                Regions Served *
                            </label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {REGIONS.map((region) => (
                                    <div key={region} className="flex items-center">
                                        <input
                                            type="checkbox"
                                            id={`region-${region}`}
                                            name={region}
                                            checked={supplyingRegions.includes(region)}
                                            onChange={handleToggleRegions}
                                            className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-zinc-300 rounded"
                                        />
                                        <label
                                            htmlFor={`region-${region}`}
                                            className="ml-2 text-sm text-zinc-700 dark:text-zinc-300"
                                        >
                                            {region}
                                        </label>
                                    </div>
                                ))}
                            </div>
                            {errors.regionsServed && (
                                <p className="text-red-500 text-sm mt-1">{errors.regionsServed}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                                Payment Terms *
                            </label>
                            <select
                                name="paymentTerms"
                                value={supplierDetails.paymentTerms || ""}
                                onChange={handleChangeSupplierDetail}
                                className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                                required
                            >
                                <option value="" disabled>
                                    Select Payment Terms
                                </option>
                                {PAYMENT_TERMS.map((term) => (
                                    <option key={term} value={term}>
                                        {term}
                                    </option>
                                ))}
                            </select>
                            {errors.paymentTerms && (
                                <p className="text-red-500 text-sm mt-1">{errors.paymentTerms}</p>
                            )}
                        </div>
                    </div>
                )}

                {activeTab === "person" && (
                    <div className="space-y-6">
                        <h3 className="text-lg font-medium text-zinc-700 dark:text-zinc-300">
                            Contact Person *
                        </h3>
                        <div className="relative">
                            <input
                                type="text"
                                value={personQuery}
                                onChange={handlePersonSearch}
                                onFocus={() => setShowPersonList(true)}
                                // onBlur={() => setTimeout(() => setShowPersonList(false), 100)}
                                placeholder="Search by name or email..."
                                className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                            />
                            {showPersonList && (
                                <div className="absolute z-10 w-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-lg max-h-60 overflow-y-auto mt-1">
                                    {filteredPersons.length === 0 ? (
                                        <div className="p-3 text-sm text-zinc-500 dark:text-zinc-400">
                                            No matching persons found
                                        </div>
                                    ) : (
                                        filteredPersons.map((person) => (
                                            <div
                                                key={person._id.toString()}
                                                onClick={() => handleSelectPerson(person)}
                                                className="p-3 hover:bg-zinc-100 dark:hover:bg-zinc-700 cursor-pointer"
                                            >
                                                {person.firstName} {person.lastName} ({person.email})
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}
                        </div>
                        {supplierPerson._id && (
                            <div className="mt-4 p-4 border rounded-lg">
                                <p className="text-sm text-zinc-700 dark:text-zinc-300">
                                    Selected: {supplierPerson.firstName} {supplierPerson.lastName} (
                                    {supplierPerson.email})
                                </p>
                            </div>
                        )}
                        {errors.person && <p className="text-red-500 text-sm mt-1">{errors.person}</p>}
                    </div>
                )}

                {activeTab === "products" && (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-medium text-zinc-700 dark:text-zinc-300">Products</h3>
                            <button
                                type="button"
                                onClick={() => setShowModal("product")}
                                className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700"
                            >
                                <FaPlus /> Add Product
                            </button>
                        </div>

                        {supplierProducts.length === 0 ? (
                            <div className="text-center py-8 text-zinc-500">No products added yet</div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-zinc-200">
                                    <thead className="bg-zinc-50 dark:bg-zinc-700">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-300 uppercase tracking-wider">
                                                Product
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-300 uppercase tracking-wider">
                                                Unit Price
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-300 uppercase tracking-wider">
                                                Min Qty
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-300 uppercase tracking-wider">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-zinc-800 divide-y divide-zinc-200">
                                        {supplierProducts.map((product, index) => (
                                            <tr key={index}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-100">
                                                    {product.productName}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-100">
                                                    {product.unitPrice.toFixed(2)}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-100">
                                                    {product.minimumOrderQuantity}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-100">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleRemoveSupplierProduct(product.productName)}
                                                        className="text-red-600 hover:text-red-900"
                                                    >
                                                        <FaTrash />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === "contracts" && (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-medium text-zinc-700 dark:text-zinc-300">Contracts</h3>
                            <button
                                type="button"
                                onClick={() => setShowModal("contract")}
                                className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700"
                            >
                                <FaPlus /> Add Contract
                            </button>
                        </div>

                        {supplierContracts.length === 0 ? (
                            <div className="text-center py-8 text-zinc-500">No contracts added yet</div>
                        ) : (
                            <div className="space-y-4">
                                {supplierContracts.map((contract, index) => (
                                    <div key={index} className="border rounded-lg p-4">
                                        <div className="flex justify-between">
                                            <div>
                                                <h4 className="font-medium">
                                                    {contract.startDate.toLocaleDateString()} -{" "}
                                                    {contract.endDate.toLocaleDateString()}
                                                </h4>
                                                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                                    {contract.negotiatedRates ? "Negotiated Rates" : "Standard Rates"}
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveSupplierContract(contract.terms)}
                                                className="text-red-600 hover:text-red-900"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                        <div className="mt-2">
                                            <p className="text-sm text-zinc-700 dark:text-zinc-300">
                                                {contract.terms.substring(0, 100)}...
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === "certifications" && (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-medium text-zinc-700 dark:text-zinc-300">
                                Certifications
                            </h3>
                            <button
                                type="button"
                                onClick={() => setShowModal("certification")}
                                className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700"
                            >
                                <FaPlus /> Add Certification
                            </button>
                        </div>

                        {supplierCertifications.length === 0 ? (
                            <div className="text-center py-8 text-zinc-500">No certifications added yet</div>
                        ) : (
                            <div className="space-y-4">
                                {supplierCertifications.map((cert, index) => (
                                    <div key={index} className="border rounded-lg p-4">
                                        <div className="flex justify-between">
                                            <div>
                                                <h4 className="font-medium">{cert.certificateName}</h4>
                                                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                                    {cert.certificateNumber} • Valid until{" "}
                                                    {cert.expiryDate.toLocaleDateString()}
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleRemoveSupplierCertification(cert.certificateNumber)
                                                }
                                                className="text-red-600 hover:text-red-900"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === "risk" && (
                    <div className="space-y-6">
                        <h3 className="text-lg font-medium text-zinc-700 dark:text-zinc-300">Risk Assessment</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                                    Financial Stability
                                </label>
                                <select
                                    name="financialStability"
                                    value={riskAssessment.financialStability}
                                    onChange={handleRiskAssessment}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                                >
                                    {RISK_LEVELS.map((level) => (
                                        <option key={level} value={level}>
                                            {level.charAt(0).toUpperCase() + level.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                                    Geopolitical Risk
                                </label>
                                <select
                                    name="geopoliticalRisk"
                                    value={riskAssessment.geopoliticalRisk}
                                    onChange={handleRiskAssessment}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                                >
                                    {RISK_LEVELS.map((level) => (
                                        <option key={level} value={level}>
                                            {level.charAt(0).toUpperCase() + level.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                                Last Evaluated
                            </label>
                            <input
                                type="date"
                                name="lastEvaluated"
                                value={riskAssessment.lastEvaluated.toISOString().split("T")[0]}
                                onChange={handleRiskAssessment}
                                className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                            />
                        </div>
                    </div>
                )}

                {/* Form Submission */}
                <div className="mt-8 flex justify-end gap-4">
                    <button
                        type="button"
                        className="px-4 py-2 border rounded text-zinc-700 hover:bg-zinc-50"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="px-6 py-2 bg-pink-600 text-white rounded hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-500"
                    >
                        Save Supplier
                    </button>
                </div>
            </form>

            {/* Render Modals */}
            {renderModal()}
        </div>
    );
}