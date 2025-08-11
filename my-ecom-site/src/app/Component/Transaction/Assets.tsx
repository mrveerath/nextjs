import { ICo_Ordinates } from "@/models/Company";
import { IAssets } from "@/models/schemas/Assets";
import { IDepartment } from "@/models/schemas/Department";
import { IPerson } from "@/models/schemas/Person";
import { IRegions } from "@/models/Company";
import { IAdmin } from "@/models/admin.model";
import React, { useState, useEffect, Dispatch, SetStateAction } from "react";
import { FaPlus, FaTrash, FaFileAlt } from "react-icons/fa";
import { dummyAdmin, dummyPersons, dummyRegions} from "../Details/lll";
import toast from "react-hot-toast";
import { useSession } from "next-auth/react";

export default function AssetsEntryForm(): React.ReactElement {
  // Constants for dropdown options
  const ASSETS_TYPE = [
    "current",
    "fixed",
    "financial",
    "intangible",
    "operating",
    "non_operating",
  ];
  
  const ASSETS_CATEGORY = [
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
  ];
  
  const OWNERSHIP_STATUS = ["owned", "leased", "sold"];
  
  const CURRENCY_TYPES = [
    "USD", "EUR", "GBP", "JPY", "CAD", "AUD", "CHF", "CNY", "INR",
    "BRL", "RUB", "MXN", "ZAR", "KRW", "SGD", "NZD", "TRY", "AED",
    "SAR", "HKD", "NRP",
  ];
  
  const STATUS_TYPES = [
    "active", "maintenance", "retired", "damaged", "underReview",
    "approved", "rejected", "disposed",
  ];
  
  const CONDITION_TYPES = ["new", "used", "needs_repair"];

  // Form state management
  const [insurancePolicy, setInsurancePolicy] = useState({
    policyNumber: "",
    insurer: "",
    coverageAmount: 0,
    expiryDate: new Date().toISOString().split('T')[0],
  });

  const [location, setLocation] = useState<ICo_Ordinates>({
    latitude: 0,
    longitude: 0,
  });

  const [assetsDetails, setAssetsDetails] = useState<Partial<IAssets>>({
    name: "",
    serialNumber: "",
    description: "",
    acquisitionCost: 0,
    currentValue: 0,
    depreciationRate: 0,
    residualValue: 0,
    leaseCostMonthly: 0,
    notes: "",
    condition: "new",
  });

  const [ownershipStatus, setOwnershipStatus] = useState<"owned" | "leased" | "sold">("owned");
  const [disposalDetails, setDisposalDetails] = useState({
    disposalDate: new Date().toISOString().split('T')[0],
    disposalValue: 0,
  });

  const [optionTypeFields, setOptionTypeFields] = useState({
    assetsType: "current" as const,
    assetCategory: "cash" as const,
    currency: "USD" as const,
    status: "active" as const,
  });

  const [dateDetails, setDateDetails] = useState({
    warrantyExpiryDate: new Date().toISOString().split('T')[0],
    purchasedDate: new Date().toISOString().split('T')[0],
    leaseStartDate: new Date().toISOString().split('T')[0],
    leaseEndDate: new Date().toISOString().split('T')[0],
  });

  const [region, setRegion] = useState<IRegions | undefined>(undefined);
  const [department, setDepartment] = useState<IDepartment | undefined>(undefined);
  const [documentFilePaths, setDocumentFilePaths] = useState<string[]>([]);
  const [newFilePath, setNewFilePath] = useState<string>("");

  // Person-related states
  const [purchasedFrom, setPurchasedFrom] = useState<IPerson | undefined>(undefined);
  const [assignedTo, setAssignedTo] = useState<IAdmin | undefined>(undefined);
  const [leaseProvider, setLeaseProvider] = useState<IPerson | undefined>(undefined);
  
  // Search states
  const [purchasedFromQuery, setPurchasedFromQuery] = useState<string>("");
  const [assignedToQuery, setAssignedToQuery] = useState<string>("");
  const [leaseProviderQuery, setLeaseProviderQuery] = useState<string>("");
  const [regionQuery, setRegionQuery] = useState<string>("");
  
  // Filtered lists
  const [filteredPurchasedFrom, setFilteredPurchasedFrom] = useState<IPerson[]>(dummyPersons);
  const [filteredAssignedTo, setFilteredAssignedTo] = useState<IAdmin[]>(dummyAdmin);
  const [filteredLeaseProvider, setFilteredLeaseProvider] = useState<IPerson[]>(dummyPersons);
  const [filteredRegions, setFilteredRegions] = useState<Partial<IRegions[]> | any>(dummyRegions);
  
  // Dropdown visibility
  const [showPurchasedFromList, setShowPurchasedFromList] = useState<boolean>(false);
  const [showAssignedToList, setShowAssignedToList] = useState<boolean>(false);
  const [showLeaseProviderList, setShowLeaseProviderList] = useState<boolean>(false);
  const [showRegionList, setShowRegionList] = useState<boolean>(false);

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Handlers
  const handleAssetsDetailsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAssetsDetails((prev) => ({
      ...prev,
      [name]: name === "acquisitionCost" || name === "currentValue" || 
              name === "depreciationRate" || name === "residualValue" || 
              name === "leaseCostMonthly" ? Number(value) : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleDisposalDetailsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDisposalDetails(prev => ({
      ...prev,
      [name]: name === "disposalValue" ? Number(value) : value
    }));
  };

  const handleOptionTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setOptionTypeFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDateDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleInsuranceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInsurancePolicy((prev) => ({
      ...prev,
      [name]: name === "coverageAmount" ? Number(value) : value,
    }));
  };

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLocation((prev) => ({ ...prev, [name]: Number(value) }));
  };

  // Search handlers
  const handlePurchasedFromSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setPurchasedFromQuery(query);
    filterItems(query, dummyPersons, setFilteredPurchasedFrom);
  };

  const handleAssignedToSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setAssignedToQuery(query);
    filterItems(query, dummyAdmins, setFilteredAssignedTo);
  };

  const handleLeaseProviderSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setLeaseProviderQuery(query);
    filterItems(query, dummyPersons, setFilteredLeaseProvider);
  };

  const handleRegionSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setRegionQuery(query);
    filterItems(query, dummyRegions, setFilteredRegions);
  };

  const filterItems = <T extends { name?: string }>(
    query: string, 
    items: T[], 
    setFiltered: React.Dispatch<React.SetStateAction<T[]> >
  ) => {
    if (query.length === 0) {
      setFiltered(items);
    } else {
      const filtered = items.filter(item => 
        item.name?.toLowerCase().includes(query.toLowerCase())
      );
      setFiltered(filtered);
    }
  };

  // Selection handlers
  const handleSelectPurchasedFrom = (person: IPerson) => {
    setPurchasedFrom(person);
    setPurchasedFromQuery(person.firstName || "");
    setShowPurchasedFromList(false);
  };

  const handleSelectAssignedTo = (admin: IAdmin) => {
    setAssignedTo(admin);
    setAssignedToQuery(admin?.person?.firstName || "");
    setShowAssignedToList(false);
  };

  const handleSelectLeaseProvider = (person: IPerson) => {
    setLeaseProvider(person);
    setLeaseProviderQuery(person.firstName || "");
    setShowLeaseProviderList(false);
  };

  const handleSelectRegion = (region: IRegions) => {
    setRegion(region);
    setRegionQuery(region.name || "");
    setShowRegionList(false);
  };

  const handleAddFilePath = () => {
    if (!newFilePath) {
      setErrors((prev) => ({ ...prev, newFilePath: "File path is required" }));
      return;
    }
    setDocumentFilePaths((prev) => [...prev, newFilePath]);
    setNewFilePath("");
    setErrors((prev) => ({ ...prev, newFilePath: "" }));
  };

  const handleRemoveFilePath = (path: string) => {
    setDocumentFilePaths((prev) => prev.filter((p) => p !== path));
  };

  // Validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    // Required fields from schema
    if (!assetsDetails.name) newErrors.name = "Asset name is required";
    if (!assetsDetails.serialNumber) newErrors.serialNumber = "Serial number is required";
    if (!region) newErrors.region = "Region is required";
    if (!assignedTo) newErrors.assignedTo = "Assigned admin is required";
    
    // Financial validations
    if (assetsDetails?.acquisitionCost! <= 0) newErrors.acquisitionCost = "Acquisition cost must be greater than 0";
    if (assetsDetails?.currentValue! <= 0) newErrors.currentValue = "Current value must be greater than 0";
    
    // Ownership-specific validations
    if (ownershipStatus === "owned") {
      if (!purchasedFrom) newErrors.purchasedFrom = "Purchased from is required for owned assets";
      if (!dateDetails.purchasedDate) newErrors.purchasedDate = "Purchase date is required";
    }
    
    if (ownershipStatus === "leased") {
      if (!leaseProvider) newErrors.leaseProvider = "Lease provider is required";
      if (!dateDetails.leaseStartDate) newErrors.leaseStartDate = "Lease start date is required";
      if (!dateDetails.leaseEndDate) newErrors.leaseEndDate = "Lease end date is required";
      if (assetsDetails.leaseCostMonthly! <= 0) newErrors.leaseCostMonthly = "Lease cost must be greater than 0";
      
      // Validate lease dates
      if (new Date(dateDetails.leaseStartDate) >= new Date(dateDetails.leaseEndDate)) {
        newErrors.leaseDates = "Lease end date must be after start date";
      }
    }
    
    if (ownershipStatus === "sold") {
      if (!disposalDetails.disposalDate) newErrors.disposalDate = "Disposal date is required";
      if (disposalDetails.disposalValue <= 0) newErrors.disposalValue = "Disposal value must be greater than 0";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    toast.loading("Creating Asset...");

    const completeAssetData = {
      ...assetsDetails,
      assetsType: optionTypeFields.assetsType,
      assetCategory: optionTypeFields.assetCategory,
      currency: optionTypeFields.currency,
      condition: assetsDetails.condition,
      status: optionTypeFields.status,
      ownershipStatus,
      purchasedDate: ownershipStatus === "owned" ? new Date(dateDetails.purchasedDate) : undefined,
      warrantyExpiryDate: dateDetails.warrantyExpiryDate ? new Date(dateDetails.warrantyExpiryDate) : undefined,
      leaseStartDate: ownershipStatus === "leased" ? new Date(dateDetails.leaseStartDate) : undefined,
      leaseEndDate: ownershipStatus === "leased" ? new Date(dateDetails.leaseEndDate) : undefined,
      leaseCostMonthly: ownershipStatus === "leased" ? assetsDetails.leaseCostMonthly : undefined,
      leaseRenewalOption: ownershipStatus === "leased" ? assetsDetails.leaseRenewalOption : undefined,
      leaseProvider: ownershipStatus === "leased" ? leaseProvider : undefined,
      purchasedFrom: ownershipStatus === "owned" ? purchasedFrom : undefined,
      disposalDate: ownershipStatus === "sold" ? new Date(disposalDetails.disposalDate) : undefined,
      disposalValue: ownershipStatus === "sold" ? disposalDetails.disposalValue : undefined,
      location,
      region,
      assignedTo,
      department,
      filePath: documentFilePaths,
      insurance: insurancePolicy.policyNumber ? {
        ...insurancePolicy,
        expiryDate: new Date(insurancePolicy.expiryDate)
      } : undefined,
    } as IAssets;

    try {
      const response = await fetch("/api/asset", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ completeAssetData }),
      });

      if (!response.ok) {
        const data = await response.json();
        toast.dismiss();
        toast.error(data.error || "Failed to create asset");
        return;
      }

      const data = await response.json();
      toast.dismiss();
      toast.success("Asset created successfully!");
      // Reset form or redirect as needed
    } catch (error) {
      toast.dismiss();
      toast.error("An unexpected error occurred");
      console.error("Asset creation error:", error);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold text-pink-600 mb-6">Asset Entry Form</h1>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-800 rounded-lg shadow p-6 space-y-6">
        
        {/* Basic Details Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Asset Name *
            </label>
            <input
              type="text"
              name="name"
              value={assetsDetails.name || ""}
              onChange={handleAssetsDetailsChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
              required
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Serial Number *
            </label>
            <input
              type="text"
              name="serialNumber"
              value={assetsDetails.serialNumber || ""}
              onChange={handleAssetsDetailsChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
              required
            />
            {errors.serialNumber && <p className="text-red-500 text-sm mt-1">{errors.serialNumber}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Asset Type *
            </label>
            <select
              name="assetsType"
              value={optionTypeFields.assetsType}
              onChange={handleOptionTypeChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
              required
            >
              {ASSETS_TYPE.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1).replace("_", " ")}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Asset Category *
            </label>
            <select
              name="assetCategory"
              value={optionTypeFields.assetCategory}
              onChange={handleOptionTypeChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
              required
            >
              {ASSETS_CATEGORY.map((category) => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1).replace("_", " ")}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Ownership Status *
            </label>
            <div className="flex space-x-4 mt-2">
              {OWNERSHIP_STATUS.map((status) => (
                <label key={status} className="inline-flex items-center">
                  <input
                    type="radio"
                    name="ownershipStatus"
                    checked={ownershipStatus === status}
                    onChange={() => setOwnershipStatus(status as any)}
                    className="h-4 w-4 text-pink-600 focus:ring-pink-600 border-zinc-300 rounded"
                  />
                  <span className="ml-2 text-sm text-zinc-700 dark:text-zinc-300">
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Condition *
            </label>
            <select
              name="condition"
              value={assetsDetails.condition || "new"}
              onChange={(e) => setAssetsDetails({...assetsDetails, condition: e.target.value as any})}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
            >
              {CONDITION_TYPES.map((condition) => (
                <option key={condition} value={condition}>
                  {condition.charAt(0).toUpperCase() + condition.slice(1).replace("_", " ")}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Status *
            </label>
            <select
              name="status"
              value={optionTypeFields.status}
              onChange={handleOptionTypeChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
            >
              {STATUS_TYPES.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1).replace("_", " ")}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Currency *
            </label>
            <select
              name="currency"
              value={optionTypeFields.currency}
              onChange={handleOptionTypeChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
            >
              {CURRENCY_TYPES.map((currency) => (
                <option key={currency} value={currency}>
                  {currency}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Description and Notes */}
        <div>
          <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={assetsDetails.description || ""}
            onChange={handleAssetsDetailsChange}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500 h-24"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
            Notes
          </label>
          <textarea
            name="notes"
            value={assetsDetails.notes || ""}
            onChange={handleAssetsDetailsChange}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500 h-24"
          />
        </div>

        {/* Financial Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Acquisition Cost *
            </label>
            <input
              type="number"
              name="acquisitionCost"
              value={assetsDetails.acquisitionCost || 0}
              onChange={handleAssetsDetailsChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
              min="0"
              step="0.01"
              required
            />
            {errors.acquisitionCost && (
              <p className="text-red-500 text-sm mt-1">{errors.acquisitionCost}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Current Value *
            </label>
            <input
              type="number"
              name="currentValue"
              value={assetsDetails.currentValue || 0}
              onChange={handleAssetsDetailsChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
              min="0"
              step="0.01"
              required
            />
            {errors.currentValue && <p className="text-red-500 text-sm mt-1">{errors.currentValue}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Depreciation Rate (%)
            </label>
            <input
              type="number"
              name="depreciationRate"
              value={assetsDetails.depreciationRate || 0}
              onChange={handleAssetsDetailsChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
              min="0"
              max="100"
              step="0.1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Residual Value
            </label>
            <input
              type="number"
              name="residualValue"
              value={assetsDetails.residualValue || 0}
              onChange={handleAssetsDetailsChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
              min="0"
              step="0.01"
            />
          </div>
        </div>

        {/* Ownership-Specific Sections */}
        {ownershipStatus === "owned" && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-zinc-700 dark:text-zinc-300">Purchase Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                  Purchased From *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={purchasedFromQuery}
                    onChange={handlePurchasedFromSearch}
                    onFocus={() => setShowPurchasedFromList(true)}
                    onBlur={() => setTimeout(() => setShowPurchasedFromList(false), 100)}
                    placeholder="Search vendor..."
                    className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
                  />
                  {showPurchasedFromList && (
                    <div className="absolute z-10 w-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-lg max-h-60 overflow-y-auto mt-1">
                      {filteredPurchasedFrom.length === 0 ? (
                        <div className="p-3 text-sm text-zinc-500 dark:text-zinc-400">
                          No matching vendors found
                        </div>
                      ) : (
                        filteredPurchasedFrom.map((person) => (
                          <div
                            key={person._id.toString()}
                            onClick={() => handleSelectPurchasedFrom(person)}
                            className="p-3 hover:bg-zinc-100 dark:hover:bg-zinc-700 cursor-pointer"
                          >
                            {person.firstName} ({person.email})
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
                {errors.purchasedFrom && (
                  <p className="text-red-500 text-sm mt-1">{errors.purchasedFrom}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                  Purchase Date *
                </label>
                <input
                  type="date"
                  name="purchasedDate"
                  value={dateDetails.purchasedDate}
                  onChange={handleDateChange}
                  className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
                />
                {errors.purchasedDate && (
                  <p className="text-red-500 text-sm mt-1">{errors.purchasedDate}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {ownershipStatus === "leased" && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-zinc-700 dark:text-zinc-300">Lease Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                  Lease Provider *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={leaseProviderQuery}
                    onChange={handleLeaseProviderSearch}
                    onFocus={() => setShowLeaseProviderList(true)}
                    onBlur={() => setTimeout(() => setShowLeaseProviderList(false), 100)}
                    placeholder="Search lease provider..."
                    className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
                  />
                  {showLeaseProviderList && (
                    <div className="absolute z-10 w-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-lg max-h-60 overflow-y-auto mt-1">
                      {filteredLeaseProvider.length === 0 ? (
                        <div className="p-3 text-sm text-zinc-500 dark:text-zinc-400">
                          No matching providers found
                        </div>
                      ) : (
                        filteredLeaseProvider.map((person) => (
                          <div
                            key={person._id.toString()}
                            onClick={() => handleSelectLeaseProvider(person)}
                            className="p-3 hover:bg-zinc-100 dark:hover:bg-zinc-700 cursor-pointer"
                          >
                            {person.firstName} ({person.email})
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
                {errors.leaseProvider && (
                  <p className="text-red-500 text-sm mt-1">{errors.leaseProvider}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                  Monthly Lease Cost *
                </label>
                <input
                  type="number"
                  name="leaseCostMonthly"
                  value={assetsDetails.leaseCostMonthly || 0}
                  onChange={handleAssetsDetailsChange}
                  className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
                  min="0"
                  step="0.01"
                />
                {errors.leaseCostMonthly && (
                  <p className="text-red-500 text-sm mt-1">{errors.leaseCostMonthly}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                  Lease Start Date *
                </label>
                <input
                  type="date"
                  name="leaseStartDate"
                  value={dateDetails.leaseStartDate}
                  onChange={handleDateChange}
                  className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                  Lease End Date *
                </label>
                <input
                  type="date"
                  name="leaseEndDate"
                  value={dateDetails.leaseEndDate}
                  onChange={handleDateChange}
                  className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
                />
              </div>

              {errors.leaseDates && (
                <div className="col-span-2">
                  <p className="text-red-500 text-sm mt-1">{errors.leaseDates}</p>
                </div>
              )}

              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="leaseRenewalOption"
                  checked={assetsDetails.leaseRenewalOption || false}
                  onChange={(e) => setAssetsDetails({
                    ...assetsDetails,
                    leaseRenewalOption: e.target.checked
                  })}
                  className="h-4 w-4 text-pink-600 focus:ring-pink-600 border-zinc-300 rounded"
                />
                <label className="ml-2 text-sm font-medium text-zinc-600 dark:text-zinc-300">
                  Lease Renewal Option
                </label>
              </div>
            </div>
          </div>
        )}

        {ownershipStatus === "sold" && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-zinc-700 dark:text-zinc-300">Disposal Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                  Disposal Date *
                </label>
                <input
                  type="date"
                  name="disposalDate"
                  value={disposalDetails.disposalDate}
                  onChange={handleDisposalDetailsChange}
                  className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
                />
                {errors.disposalDate && (
                  <p className="text-red-500 text-sm mt-1">{errors.disposalDate}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                  Disposal Value *
                </label>
                <input
                  type="number"
                  name="disposalValue"
                  value={disposalDetails.disposalValue || 0}
                  onChange={handleDisposalDetailsChange}
                  className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
                  min="0"
                  step="0.01"
                />
                {errors.disposalValue && (
                  <p className="text-red-500 text-sm mt-1">{errors.disposalValue}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Location */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-zinc-700 dark:text-zinc-300">Location</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                Latitude
              </label>
              <input
                type="number"
                name="latitude"
                value={location.latitude}
                onChange={handleLocationChange}
                className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
                step="any"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                Longitude
              </label>
              <input
                type="number"
                name="longitude"
                value={location.lognitude}
                onChange={handleLocationChange}
                className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
                step="any"
              />
            </div>
          </div>
        </div>

        {/* Region and Assignment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Region *
            </label>
            <div className="relative">
              <input
                type="text"
                value={regionQuery}
                onChange={handleRegionSearch}
                onFocus={() => setShowRegionList(true)}
                onBlur={() => setTimeout(() => setShowRegionList(false), 100)}
                placeholder="Search region..."
                className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
              />
              {showRegionList && (
                <div className="absolute z-10 w-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-lg max-h-60 overflow-y-auto mt-1">
                  {filteredRegions.length === 0 ? (
                    <div className="p-3 text-sm text-zinc-500 dark:text-zinc-400">
                      No matching regions found
                    </div>
                  ) : (
                    filteredRegions.map((region) => (
                      <div
                        key={region._id.toString()}
                        onClick={() => handleSelectRegion(region)}
                        className="p-3 hover:bg-zinc-100 dark:hover:bg-zinc-700 cursor-pointer"
                      >
                        {region.name}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
            {errors.region && <p className="text-red-500 text-sm mt-1">{errors.region}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Assigned To (Admin) *
            </label>
            <div className="relative">
              <input
                type="text"
                value={assignedToQuery}
                onChange={handleAssignedToSearch}
                onFocus={() => setShowAssignedToList(true)}
                onBlur={() => setTimeout(() => setShowAssignedToList(false), 100)}
                placeholder="Search admin..."
                className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
              />
              {showAssignedToList && (
                <div className="absolute z-10 w-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-lg max-h-60 overflow-y-auto mt-1">
                  {filteredAssignedTo.length === 0 ? (
                    <div className="p-3 text-sm text-zinc-500 dark:text-zinc-400">
                      No matching admins found
                    </div>
                  ) : (
                    filteredAssignedTo.map((admin) => (
                      <div
                        key={admin._id.toString()}
                        onClick={() => handleSelectAssignedTo(admin)}
                        className="p-3 hover:bg-zinc-100 dark:hover:bg-zinc-700 cursor-pointer"
                      >
                        {admin.name} ({admin.email})
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
            {errors.assignedTo && <p className="text-red-500 text-sm mt-1">{errors.assignedTo}</p>}
          </div>
        </div>

        {/* Department */}
        <div>
          <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
            Department
          </label>
          <input
            type="text"
            value={department?.name || ""}
            onChange={(e) => setDepartment({...department, name: e.target.value} as IDepartment)}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
          />
        </div>

        {/* Insurance Policy */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-zinc-700 dark:text-zinc-300">Insurance Policy</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                Policy Number
              </label>
              <input
                type="text"
                name="policyNumber"
                value={insurancePolicy.policyNumber}
                onChange={handleInsuranceChange}
                className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                Insurer
              </label>
              <input
                type="text"
                name="insurer"
                value={insurancePolicy.insurer}
                onChange={handleInsuranceChange}
                className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                Coverage Amount
              </label>
              <input
                type="number"
                name="coverageAmount"
                value={insurancePolicy.coverageAmount}
                onChange={handleInsuranceChange}
                className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                Expiry Date
              </label>
              <input
                type="date"
                name="expiryDate"
                value={insurancePolicy.expiryDate}
                onChange={handleInsuranceChange}
                className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
              />
            </div>
          </div>
        </div>

        {/* Document File Paths */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-zinc-700 dark:text-zinc-300">Document References</h3>
          <div className="flex items-center gap-4">
            <input
              type="text"
              value={newFilePath}
              onChange={(e) => setNewFilePath(e.target.value)}
              placeholder="Enter document reference or path..."
              className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
            />
            <button
              type="button"
              onClick={handleAddFilePath}
              className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700"
            >
              <FaPlus /> Add
            </button>
          </div>
          {errors.newFilePath && <p className="text-red-500 text-sm mt-1">{errors.newFilePath}</p>}
          {documentFilePaths.length > 0 && (
            <ul className="mt-2 space-y-2">
              {documentFilePaths.map((path, index) => (
                <li key={index} className="flex items-center justify-between p-2 border rounded">
                  <span className="text-sm text-zinc-700 dark:text-zinc-300">{path}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFilePath(path)}
                    className="text-red-600 hover:text-red-900"
                  >
                    <FaTrash />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Warranty Date */}
        <div>
          <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
            Warranty Expiry Date
          </label>
          <input
            type="date"
            name="warrantyExpiryDate"
            value={dateDetails.warrantyExpiryDate}
            onChange={handleDateChange}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-600 focus:border-pink-500"
          />
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-4">
          <button
            type="button"
            className="px-4 py-2 border rounded text-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-pink-600 text-white rounded hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            Save Asset
          </button>
        </div>
      </form>
    </div>
  );
}