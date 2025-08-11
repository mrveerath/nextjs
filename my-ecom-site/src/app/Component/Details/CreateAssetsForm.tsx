"use client";
import { useEffect, useState } from "react";
import { dummyPersons } from "./lll"; // Assuming this is your dummy data file
import { IPerson } from "@/models/schemas/Person";
import PersonField from "../Fields/PersonField";
import { FaPlus } from "react-icons/fa";

export default function CreateAssetsForm(): React.ReactElement {
    const assetsTypes: string[] = [
        "current",
        "fixed",
        "financial",
        "intangible",
        "operating",
        "non_operating",
        "leased",
    ];
    const assetsCategories: string[] = [
        "cash",
        "inventory",
        "accounts_receivable",
        "land",
        "building",
        "vehicle",
        "equipment",
        "stocks",
        "bonds",
        "mutual_funds",
        "patents",
        "trademarks",
        "copyrights",
        "machinery",
        "tools",
        "warehouse_infra",
        "real_estate",
        "investment_property",
        "leased_vehicle",
        "leased_equipment",
        "leased_building",
    ];
    const status: string[] = [
        "active",
        "maintenance",
        "retired",
        "damaged",
        "leased",
        "created",
        "sold",
        "buy",
        "underReview",
        "approved",
        "rejected",
        "disposed",
    ];
    const leaseCostPayType: string[] = [
        "monthly",
        "weekly",
        "daily",
        "half yearly",
        "annually",
    ];
    const conditions: string[] = ["new", "used", "needs_repair"];
    const currencies: string[] = ["USD", "EUR", "GBP", "INR"];

    // Initial state with leaseDetails nested object
    const initialState = {
        assetsName: "",
        serialNumber: "",
        assetsType: "",
        assetCategory: "",
        description: "",
        person: null as IPerson | null,
        purchasedDate: "",
        warrantyExpiryDate: new Date().toISOString().split("T")[0],
        acquisitionCost: 0,
        value: 0,
        currency: "USD",
        status: "created",
        depreciationRate: 0,
        residualValue: 0,
        condition: "new",
        warehouse: "",
        region: "",
        assignedTo: "",
        leaseDetails: {
            leaseStartDate: "",
            leaseEndDate: "",
            leaseCost: 0,
            leaseCostPayType: "",
            leaseRenewalOption: false,
        },
    };

    // Form state
    const [formData, setFormData] = useState(initialState);
    const [showPersonList, setShowPersonList] = useState<boolean>(false);
    const [filteredPersons, setFilteredPersons] = useState<IPerson[]>(dummyPersons);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [personName, setPersonName] = useState<string>("");
    const [showLeaseProviderList, setShowLeaseProviderList] = useState<boolean>(false);
    const [isPropertyOnLeased, setIsPropertyOnLeased] = useState<boolean>(false);
    const [leaseProvider, setLeaseProvider] = useState<IPerson | null>(null);
    const [leaseProviderName, setLeaseProviderName] = useState<string>("");
    const [imageFilePathUrl, setImageFilePathUrl] = useState<string>("");
    const [imagesUrl, setImagesUrls] = useState<string[]>([]);
    const [location, setLocation] = useState<{ lat: string; lng: string }>({ lat: "", lng: "" });
    const [insurance, setInsurance] = useState({
        policyNumber: "",
        insurer: "",
        coverageAmount: 0,
        expiryDate: "",
    });

    // Handle image addition with validation
    const handleAddImages = () => {
        if (!imageFilePathUrl || !imageFilePathUrl.match(/\.(jpeg|jpg|png|gif)$/)) {
            alert("Please enter a valid image URL (jpg, png, gif)");
            return;
        }
        setImagesUrls((prev) => [...prev, imageFilePathUrl]);
        setImageFilePathUrl("");
    };

    // Handle image removal
    const handleRemoveImage = (url: string) => {
        setImagesUrls((prev) => prev.filter((fileUrl) => fileUrl !== url));
    };

    // Handle input changes
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        if (["leaseStartDate", "leaseEndDate", "leaseCost", "leaseCostPayType"].includes(name)) {
            setFormData((prev) => ({
                ...prev,
                leaseDetails: { ...prev.leaseDetails, [name]: value },
            }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    // Handle checkbox for lease renewal
    const handleLeaseRenewalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData((prev) => ({
            ...prev,
            leaseDetails: { ...prev.leaseDetails, leaseRenewalOption: e.target.checked },
        }));
    };

    // Handle location change
    const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setLocation((prev) => ({ ...prev, [name]: value }));
    };

    // Handle insurance change
    const handleInsuranceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setInsurance((prev) => ({ ...prev, [name]: value }));
    };

    // Filter persons based on search
    useEffect(() => {
        if (personName.length === 0) {
            setFilteredPersons(dummyPersons);
        } else {
            const filtered = dummyPersons.filter(
                (p: IPerson) =>
                    `${p.firstName} ${p.lastName}`.toLowerCase().includes(personName.toLowerCase()) ||
                    p.email.toLowerCase().includes(personName.toLowerCase())
            );
            setFilteredPersons(filtered);
        }
    }, [personName]);

    // Handle person selection
    const handlePersonSelect = (selectedPerson: IPerson, isLeaseProvider: boolean = false) => {
        if (isLeaseProvider) {
            setLeaseProviderName(`${selectedPerson.firstName} ${selectedPerson.lastName}`);
            setLeaseProvider(selectedPerson);
            setShowLeaseProviderList(false);
        } else {
            setPersonName(`${selectedPerson.firstName} ${selectedPerson.lastName}`);
            setFormData((prev) => ({ ...prev, person: selectedPerson }));
            setShowPersonList(false);
        }
        if (errors.person) setErrors((prev) => ({ ...prev, person: "" }));
    };

    // Form submission
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const newErrors: { [key: string]: string } = {};

        if (!formData.assetsName) newErrors.assetsName = "Name is required";
        if (!formData.assetsType) newErrors.assetsType = "Type is required";
        if (!formData.assetCategory) newErrors.assetCategory = "Category is required";
        if (!formData.person) newErrors.person = "Purchased from is required";
        if (!formData.region) newErrors.region = "Region is required";
        if (!formData.assignedTo) newErrors.assignedTo = "Assigned to is required";
        if (isPropertyOnLeased && !leaseProvider) newErrors.leaseProvider = "Lease provider is required";
        if (formData.acquisitionCost < 0) newErrors.acquisitionCost = "Cost cannot be negative";
        if (formData.value < 0) newErrors.value = "Value cannot be negative";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const submitData = {
            ...formData,
            location: ["land", "building", "real_estate", "investment_property", "leased_building"].includes(
                formData.assetCategory
            )
                ? { lat: Number(location.lat), lng: Number(location.lng) }
                : null,
            insurance: insurance.policyNumber ? insurance : null,
            isLeased: isPropertyOnLeased,
            leaseProvider: isPropertyOnLeased ? leaseProvider : null,
            leaseDetails: isPropertyOnLeased ? formData.leaseDetails : null,
            images: imagesUrl,
        };

        console.log("Form submitted:", submitData);
        setFormData(initialState);
        setImagesUrls([]);
        setLeaseProvider(null);
        setLeaseProviderName("");
        setPersonName("");
        setLocation({ lat: "", lng: "" });
        setInsurance({ policyNumber: "", insurer: "", coverageAmount: 0, expiryDate: "" });
        alert("Asset created successfully!");
    };

    // Handle lease checkbox
    const handleIsLeased = (e: React.ChangeEvent<HTMLInputElement>) => {
        setIsPropertyOnLeased(e.target.checked);
    };

    return (
        <div className="max-w-4xl flex items-center flex-col justify-center">
            <form onSubmit={handleSubmit} className="w-full space-y-6">
                <div className="flex gap-4">
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="assetsName">
                            Name:
                        </label>
                        <input
                            className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                            type="text"
                            name="assetsName"
                            id="assetsName"
                            value={formData.assetsName}
                            onChange={handleChange}
                        />
                        {errors.assetsName && <p className="text-red-500 text-sm mt-1">{errors.assetsName}</p>}
                    </div>
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="serialNumber">
                            Serial Number:
                        </label>
                        <input
                            className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                            type="text"
                            name="serialNumber"
                            id="serialNumber"
                            value={formData.serialNumber}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="status">
                            Status
                        </label>
                        <select
                            className="w-full p-2 rounded-lg border border-zinc-600 bg-zinc-700 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-600"
                            name="status"
                            id="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            {status.map((state, index) => (
                                <option key={index} value={state}>
                                    {state}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="assetsType">
                            Type
                        </label>
                        <select
                            className="w-full p-2 rounded-lg border border-zinc-600 bg-zinc-700 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-600"
                            name="assetsType"
                            id="assetsType"
                            value={formData.assetsType}
                            onChange={handleChange}
                        >
                            <option value="" disabled>
                                Select Your Assets Type
                            </option>
                            {assetsTypes.map((assetType, index) => (
                                <option key={index} value={assetType}>
                                    {assetType}
                                </option>
                            ))}
                        </select>
                        {errors.assetsType && <p className="text-red-500 text-sm mt-1">{errors.assetsType}</p>}
                    </div>
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="assetCategory">
                            Category
                        </label>
                        <select
                            className="w-full p-2 rounded-lg border border-zinc-600 bg-zinc-700 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-600"
                            name="assetCategory"
                            id="assetCategory"
                            value={formData.assetCategory}
                            onChange={handleChange}
                        >
                            <option value="">Select Your Assets Category</option>
                            {assetsCategories.map((assetCategory, index) => (
                                <option key={index} value={assetCategory}>
                                    {assetCategory}
                                </option>
                            ))}
                        </select>
                        {errors.assetCategory && (
                            <p className="text-red-500 text-sm mt-1">{errors.assetCategory}</p>
                        )}
                    </div>
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="depreciationRate">
                            Depreciation Rate
                        </label>
                        <input
                            type="number"
                            className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                            name="depreciationRate"
                            id="depreciationRate"
                            value={formData.depreciationRate}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="purchasedDate">
                            Purchase Date
                        </label>
                        <input
                            className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                            type="date"
                            name="purchasedDate"
                            id="purchasedDate"
                            value={formData.purchasedDate}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="warrantyExpiryDate">
                            Warranty Expiry Date
                        </label>
                        <input
                            className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                            type="date"
                            name="warrantyExpiryDate"
                            id="warrantyExpiryDate"
                            value={formData.warrantyExpiryDate}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="region">
                            Region
                        </label>
                        <select
                            className="w-full p-2 rounded-lg border border-zinc-600 bg-zinc-700 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-600"
                            name="region"
                            id="region"
                            value={formData.region}
                            onChange={handleChange}
                        >
                            <option value="" disabled>
                                Select Region
                            </option>
                            <option value="region1">Region 1</option>
                            <option value="region2">Region 2</option>
                        </select>
                        {errors.region && <p className="text-red-500 text-sm mt-1">{errors.region}</p>}
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="w-full flex flex-col relative">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="person">
                            Purchased From
                        </label>
                        <input
                            onFocus={() => setShowPersonList(true)}
                            onBlur={() => setTimeout(() => setShowPersonList(false), 200)}
                            value={personName}
                            onChange={(e) => setPersonName(e.target.value)}
                            type="text"
                            className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                            id="person"
                            placeholder="Search for a person"
                        />
                        {showPersonList && (
                            <div className="absolute z-10 mt-20 w-full max-h-[300px] overflow-y-auto bg-zinc-800 border border-zinc-600 rounded-lg shadow-lg">
                                {filteredPersons.length > 0 ? (
                                    filteredPersons.map((person) => (
                                        <div
                                            key={person.email}
                                            onClick={() => handlePersonSelect(person)}
                                            className="cursor-pointer p-2 hover:bg-zinc-700 transition-all"
                                        >
                                            <PersonField
                                                firstName={person.firstName}
                                                lastName={person.lastName}
                                                imageUrl={person.imageUrl}
                                                email={person.email}
                                            />
                                        </div>
                                    ))
                                ) : (
                                    <p className="p-2 text-zinc-400">No matching persons found</p>
                                )}
                            </div>
                        )}
                        {errors.person && <p className="text-red-500 text-sm mt-1">{errors.person}</p>}
                    </div>
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="assignedTo">
                            Assigned To
                        </label>
                        <select
                            className="w-full p-2 rounded-lg border border-zinc-600 bg-zinc-700 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-600"
                            name="assignedTo"
                            id="assignedTo"
                            value={formData.assignedTo}
                            onChange={handleChange}
                        >
                            <option value="" disabled>
                                Select Employee
                            </option>
                            <option value="emp1">Employee 1</option>
                            <option value="emp2">Employee 2</option>
                        </select>
                        {errors.assignedTo && <p className="text-red-500 text-sm mt-1">{errors.assignedTo}</p>}
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="acquisitionCost">
                            Acquisition Cost
                        </label>
                        <input
                            className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                            type="number"
                            name="acquisitionCost"
                            id="acquisitionCost"
                            value={formData.acquisitionCost}
                            onChange={handleChange}
                        />
                        {errors.acquisitionCost && <p className="text-red-500 text-sm mt-1">{errors.acquisitionCost}</p>}
                    </div>
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="value">
                            Value
                        </label>
                        <input
                            type="number"
                            name="value"
                            id="value"
                            value={formData.value}
                            onChange={handleChange}
                            className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                        />
                        {errors.value && <p className="text-red-500 text-sm mt-1">{errors.value}</p>}
                    </div>
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="currency">
                            Currency Type
                        </label>
                        <select
                            className="w-full p-2 rounded-lg border border-zinc-600 bg-zinc-700 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-600"
                            name="currency"
                            id="currency"
                            value={formData.currency}
                            onChange={handleChange}
                        >
                            {currencies.map((currency, index) => (
                                <option key={index} value={currency}>
                                    {currency}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="residualValue">
                            Residual Value
                        </label>
                        <input
                            type="number"
                            name="residualValue"
                            id="residualValue"
                            value={formData.residualValue}
                            onChange={handleChange}
                            className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                        />
                    </div>
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="condition">
                            Condition
                        </label>
                        <select
                            className="w-full p-2 rounded-lg border border-zinc-600 bg-zinc-700 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-600"
                            name="condition"
                            id="condition"
                            value={formData.condition}
                            onChange={handleChange}
                        >
                            {conditions.map((condition, index) => (
                                <option key={index} value={condition}>
                                    {condition}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="warehouse">
                            Warehouse
                        </label>
                        <select
                            className="w-full p-2 rounded-lg border border-zinc-600 bg-zinc-700 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-600"
                            name="warehouse"
                            id="warehouse"
                            value={formData.warehouse}
                            onChange={handleChange}
                        >
                            <option value="" disabled>
                                Select Warehouse
                            </option>
                            <option value="wh1">Warehouse 1</option>
                            <option value="wh2">Warehouse 2</option>
                        </select>
                    </div>
                </div>

                {["land", "building", "real_estate", "investment_property", "leased_building"].includes(
                    formData.assetCategory
                ) && (
                    <div className="flex gap-4">
                        <div className="w-full flex flex-col">
                            <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="lat">
                                Latitude
                            </label>
                            <input
                                type="text"
                                name="lat"
                                id="lat"
                                value={location.lat}
                                onChange={handleLocationChange}
                                className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                                placeholder="Enter latitude"
                            />
                        </div>
                        <div className="w-full flex flex-col">
                            <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="lng">
                                Longitude
                            </label>
                            <input
                                type="text"
                                name="lng"
                                id="lng"
                                value={location.lng}
                                onChange={handleLocationChange}
                                className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                                placeholder="Enter longitude"
                            />
                        </div>
                    </div>
                )}

                <div className="w-full flex flex-col">
                    <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="imageUrl">
                        Upload Images (URL)
                    </label>
                    <div className="flex items-center gap-2">
                        <input
                            className="p-2 flex-1 bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                            id="imageUrl"
                            type="url"
                            value={imageFilePathUrl}
                            onChange={(e) => setImageFilePathUrl(e.target.value)}
                            placeholder="Enter image URL"
                        />
                        <button
                            onClick={handleAddImages}
                            type="button"
                            className="h-10 w-10 bg-pink-600 text-white rounded flex items-center justify-center"
                        >
                            <FaPlus />
                        </button>
                    </div>
                    {imagesUrl.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                            {imagesUrl.map((url, index) => (
                                <div key={index} className="relative">
                                    <img
                                        src={url}
                                        alt={`Image ${index}`}
                                        className="w-20 h-20 object-cover rounded"
                                        onError={() => alert("Invalid image URL")}
                                    />
                                    <button
                                        onClick={() => handleRemoveImage(url)}
                                        className="absolute top-0 right-0 bg-pink-600 text-white h-6 w-6 rounded"
                                    >
                                        X
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex gap-4">
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="policyNumber">
                            Insurance Policy Number
                        </label>
                        <input
                            type="text"
                            name="policyNumber"
                            id="policyNumber"
                            value={insurance.policyNumber}
                            onChange={handleInsuranceChange}
                            className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                        />
                    </div>
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="insurer">
                            Insurer
                        </label>
                        <input
                            type="text"
                            name="insurer"
                            id="insurer"
                            value={insurance.insurer}
                            onChange={handleInsuranceChange}
                            className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                        />
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="coverageAmount">
                            Coverage Amount
                        </label>
                        <input
                            type="number"
                            name="coverageAmount"
                            id="coverageAmount"
                            value={insurance.coverageAmount}
                            onChange={handleInsuranceChange}
                            className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                        />
                    </div>
                    <div className="w-full flex flex-col">
                        <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="expiryDate">
                            Insurance Expiry Date
                        </label>
                        <input
                            type="date"
                            name="expiryDate"
                            id="expiryDate"
                            value={insurance.expiryDate}
                            onChange={handleInsuranceChange}
                            className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <div className="flex gap-4 p-2 rounded bg-zinc-700">
                        <input onChange={handleIsLeased} type="checkbox" name="isLeased" id="isLeased" />
                        <label htmlFor="isLeased">Is This Property Leased</label>
                    </div>
                    {isPropertyOnLeased && (
                        <div className="flex gap-4 flex-col">
                            <div className="flex gap-4">
                                <div className="w-full flex flex-col relative">
                                    <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="leaseProvider">
                                        Lease Provider
                                    </label>
                                    <input
                                        onFocus={() => setShowLeaseProviderList(true)}
                                        onBlur={() => setTimeout(() => setShowLeaseProviderList(false), 200)}
                                        value={leaseProviderName}
                                        onChange={(e) => setLeaseProviderName(e.target.value)}
                                        type="text"
                                        className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                                        id="leaseProvider"
                                        placeholder="Search for a person"
                                    />
                                    {showLeaseProviderList && (
                                        <div className="absolute z-10 mt-20 w-full max-h-[300px] overflow-y-auto bg-zinc-800 border border-zinc-600 rounded-lg shadow-lg">
                                            {filteredPersons.length > 0 ? (
                                                filteredPersons.map((person) => (
                                                    <div
                                                        key={person.email}
                                                        onClick={() => handlePersonSelect(person, true)}
                                                        className="cursor-pointer p-2 hover:bg-zinc-700 transition-all"
                                                    >
                                                        <PersonField
                                                            firstName={person.firstName}
                                                            lastName={person.lastName}
                                                            imageUrl={person.imageUrl}
                                                            email={person.email}
                                                        />
                                                    </div>
                                                ))
                                            ) : (
                                                <p className="p-2 text-zinc-400">No matching persons found</p>
                                            )}
                                        </div>
                                    )}
                                    {errors.leaseProvider && (
                                        <p className="text-red-500 text-sm mt-1">{errors.leaseProvider}</p>
                                    )}
                                </div>
                                <div className="w-full flex flex-col">
                                    <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="leaseStartDate">
                                        Lease Start Date
                                    </label>
                                    <input
                                        type="date"
                                        name="leaseStartDate"
                                        id="leaseStartDate"
                                        value={formData.leaseDetails.leaseStartDate}
                                        onChange={handleChange}
                                        className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                                    />
                                </div>
                                <div className="w-full flex flex-col">
                                    <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="leaseEndDate">
                                        Lease End Date
                                    </label>
                                    <input
                                        type="date"
                                        name="leaseEndDate"
                                        id="leaseEndDate"
                                        value={formData.leaseDetails.leaseEndDate}
                                        onChange={handleChange}
                                        className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        name="leaseRenewalOption"
                                        id="leaseRenewalOption"
                                        checked={formData.leaseDetails.leaseRenewalOption}
                                        onChange={handleLeaseRenewalChange}
                                    />
                                    <label htmlFor="leaseRenewalOption">Lease Renewal Option</label>
                                </div>
                                <div className="w-full flex flex-col">
                                    <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="leaseCostPayType">
                                        Lease Cost Pay Type
                                    </label>
                                    <select
                                        name="leaseCostPayType"
                                        id="leaseCostPayType"
                                        value={formData.leaseDetails.leaseCostPayType}
                                        onChange={handleChange}
                                        className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                                    >
                                        <option value="" disabled>
                                            Select Pay Type
                                        </option>
                                        {leaseCostPayType.map((payType, index) => (
                                            <option key={index} value={payType}>
                                                {payType}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="w-full flex flex-col">
                                    <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="leaseCost">
                                        Lease Cost
                                    </label>
                                    <input
                                        type="number"
                                        name="leaseCost"
                                        id="leaseCost"
                                        value={formData.leaseDetails.leaseCost}
                                        onChange={handleChange}
                                        className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="w-full flex flex-col">
                    <label className="mb-3 text-sm font-bold text-pink-600" htmlFor="description">
                        Description
                    </label>
                    <textarea
                        className="p-2 w-full bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                        name="description"
                        id="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={3}
                    />
                </div>

                <button
                    type="submit"
                    className="w-full p-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 transition-all"
                >
                    Create Asset
                </button>
            </form>
        </div>
    );
}