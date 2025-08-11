import { IMaintenance } from "@/models/schemas/Maintainance";
import { IAssets } from "@/models/schemas/Assets";
import { IAdmin } from "@/models/admin.model";
import React, { useState, useEffect } from "react";

export default function MaintenanceForm(): React.ReactElement {
  // Form state
  const [maintenanceDetail, setMaintenanceDetail] = useState<Partial<IMaintenance>>({
    maintenanceDate: new Date().toISOString().split('T')[0],
    description: "",
    cost: 0,
    status: "pending",
    priority: "medium",
    asset: undefined,
    assignedTo: undefined,
    completedDate: undefined,
    notes: "",
  });

  // Data for dropdowns
  const [assets, setAssets] = useState<IAssets[]>([]);
  const [admins, setAdmins] = useState<IAdmin[]>([]);
  const [showAssetList, setShowAssetList] = useState(false);
  const [showAdminList, setShowAdminList] = useState(false);
  const [assetQuery, setAssetQuery] = useState("");
  const [adminQuery, setAdminQuery] = useState("");
  const [filteredAssets, setFilteredAssets] = useState<IAssets[]>([]);
  const [filteredAdmins, setFilteredAdmins] = useState<IAdmin[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Fetch data for dropdowns
  useEffect(() => {
    // Mock data - replace with actual API calls
    setAssets([
      { _id: "1", name: "Generator A", serialNumber: "GEN-001" },
      { _id: "2", name: "HVAC System", serialNumber: "HVAC-002" },
    ]);
    setAdmins([
      { _id: "1", name: "John Doe", email: "john@example.com" },
      { _id: "2", name: "Jane Smith", email: "jane@example.com" },
    ]);
  }, []);

  // Filter assets based on search query
  useEffect(() => {
    if (assetQuery.length === 0) {
      setFilteredAssets(assets);
    } else {
      setFilteredAssets(assets.filter(asset =>
        asset.name.toLowerCase().includes(assetQuery.toLowerCase()) ||
        asset.serialNumber.toLowerCase().includes(assetQuery.toLowerCase())
      ));
    }
  }, [assetQuery, assets]);

  // Filter admins based on search query
  useEffect(() => {
    if (adminQuery.length === 0) {
      setFilteredAdmins(admins);
    } else {
      setFilteredAdmins(admins.filter(admin =>
        admin.name.toLowerCase().includes(adminQuery.toLowerCase()) ||
        admin.email.toLowerCase().includes(adminQuery.toLowerCase())
      ));
    }
  }, [adminQuery, admins]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setMaintenanceDetail(prev => ({
      ...prev,
      [name]: name === "cost" ? Number(value) : value
    }));
    setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setMaintenanceDetail(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectAsset = (asset: IAssets) => {
    setMaintenanceDetail(prev => ({ ...prev, asset }));
    setAssetQuery(asset.name);
    setShowAssetList(false);
  };

  const handleSelectAdmin = (admin: IAdmin) => {
    setMaintenanceDetail(prev => ({ ...prev, assignedTo: admin }));
    setAdminQuery(admin.name);
    setShowAdminList(false);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!maintenanceDetail.maintenanceDate) newErrors.maintenanceDate = "Maintenance date is required";
    if (!maintenanceDetail.asset) newErrors.asset = "Asset is required";
    if (maintenanceDetail.cost < 0) newErrors.cost = "Cost cannot be negative";
    if (!maintenanceDetail.description) newErrors.description = "Description is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      console.log("Submitting:", maintenanceDetail);
      // Replace with actual API call
      // const response = await fetch('/api/maintenance', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(maintenanceDetail)
      // });
      alert("Maintenance record created successfully!");
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to create maintenance record");
    }
  };

  return (
    <div className="container mx-auto p-6 bg-zinc-100 dark:bg-zinc-900 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-zinc-800 dark:text-zinc-100">Maintenance Form</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-zinc-800 p-6 rounded-lg shadow-md">
        {/* Asset Selection */}
        <div>
          <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Asset *</label>
          <div className="relative">
            <input
              type="text"
              value={assetQuery}
              onChange={(e) => setAssetQuery(e.target.value)}
              onFocus={() => setShowAssetList(true)}
              onBlur={() => setTimeout(() => setShowAssetList(false), 200)}
              placeholder="Search asset..."
              className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            />
            {showAssetList && (
              <div className="absolute z-10 w-full mt-1 bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {filteredAssets.length === 0 ? (
                  <div className="p-3 text-sm text-zinc-500 dark:text-zinc-400">No matching assets found</div>
                ) : (
                  filteredAssets.map(asset => (
                    <div
                      key={asset._id}
                      onClick={() => handleSelectAsset(asset)}
                      className="p-3 hover:bg-zinc-100 dark:hover:bg-zinc-600 cursor-pointer"
                    >
                      {asset.name} ({asset.serialNumber})
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
          {errors.asset && <p className="text-pink-600 text-sm mt-1">{errors.asset}</p>}
        </div>

        {/* Maintenance Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Maintenance Date *</label>
            <input
              type="date"
              name="maintenanceDate"
              value={maintenanceDetail.maintenanceDate}
              onChange={handleDateChange}
              className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            />
            {errors.maintenanceDate && <p className="text-pink-600 text-sm mt-1">{errors.maintenanceDate}</p>}
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Status</label>
            <select
              name="status"
              value={maintenanceDetail.status}
              onChange={handleInputChange}
              className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            >
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Priority</label>
            <select
              name="priority"
              value={maintenanceDetail.priority}
              onChange={handleInputChange}
              className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Cost</label>
            <input
              type="number"
              name="cost"
              value={maintenanceDetail.cost}
              onChange={handleInputChange}
              className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
              min="0"
              step="0.01"
            />
            {errors.cost && <p className="text-pink-600 text-sm mt-1">{errors.cost}</p>}
          </div>

          {maintenanceDetail.status === "completed" && (
            <div>
              <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Completion Date</label>
              <input
                type="date"
                name="completedDate"
                value={maintenanceDetail.completedDate || ''}
                onChange={handleDateChange}
                className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
              />
            </div>
          )}
        </div>

        {/* Assigned To */}
        <div>
          <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Assigned To</label>
          <div className="relative">
            <input
              type="text"
              value={adminQuery}
              onChange={(e) => setAdminQuery(e.target.value)}
              onFocus={() => setShowAdminList(true)}
              onBlur={() => setTimeout(() => setShowAdminList(false), 200)}
              placeholder="Search admin..."
              className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            />
            {showAdminList && (
              <div className="absolute z-10 w-full mt-1 bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {filteredAdmins.length === 0 ? (
                  <div className="p-3 text-sm text-zinc-500 dark:text-zinc-400">No matching admins found</div>
                ) : (
                  filteredAdmins.map(admin => (
                    <div
                      key={admin._id}
                      onClick={() => handleSelectAdmin(admin)}
                      className="p-3 hover:bg-zinc-100 dark:hover:bg-zinc-600 cursor-pointer"
                    >
                      {admin.name} ({admin.email})
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Description *</label>
          <textarea
            name="description"
            value={maintenanceDetail.description}
            onChange={handleInputChange}
            className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            rows={4}
          />
          {errors.description && <p className="text-pink-600 text-sm mt-1">{errors.description}</p>}
        </div>

        {/* Notes */}
        <div>
          <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Notes</label>
          <textarea
            name="notes"
            value={maintenanceDetail.notes || ''}
            onChange={handleInputChange}
            className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            rows={2}
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 bg-pink-600 text-white rounded-md hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-600 focus:ring-offset-2 focus:ring-offset-zinc-100 dark:focus:ring-offset-zinc-900"
          >
            Submit Maintenance
          </button>
        </div>
      </form>
    </div>
  );
}