"use client"
import React, { useState } from "react";
import { IContacts } from "@/models/Company";
import { C_Contract_Detail, C_Shipping_Capabilites, ICarrier } from "@/models/schemas/Carrier";
import { FaTrash, FaX, FaPlus } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { toast } from "react-hot-toast"
import { useRouter } from "next/navigation";

const REGIONS = ['North America', 'South America', 'Europe', 'Asia', 'Africa', 'Middle East', 'Oceania'];
const SERVICE_TYPES = ['Standard', 'Express', 'Overnight', 'Refrigerated', 'Hazardous', 'Oversized'];
const SHIPPING_METHODS = ['Air', 'Sea', 'Ground', 'Express', 'Other'];

export default function CarrierForm(): React.ReactElement {
  const router = useRouter()
  const [carrierContactInfo, setCarrierContactInfo] = useState<Partial<IContacts>>({
    email: "",
    phone: "",
    supportEmail: "",
    website: ""
  })
  const [carrierBasicDetails, setCarrierBasicDetails] = useState({
    name: "",
    trackingUrl: "",
  })
  const [shippingCapability, setShippingCapability] = useState<C_Shipping_Capabilites>({
    avgTransitTime: 0,
    maxVolume: 0,
    maxWeight: 0,
    method: "Air",
    specialRequirements: "",
  });
  const [contractDetail, setContractDetail] = useState<C_Contract_Detail>({
    startDate: new Date(),
    endDate:new Date() ,
    terms: "",
    negotiatedRates: false,
    documentUrl: [],
    renewalTerms: "",
  });
  const [servedRegion, setServedRegion] = useState<string[]>([])
  const [serveServiceType, setServiceType] = useState<string[]>([])
  const [contractDetails, setContractDetails] = useState<C_Contract_Detail[]>([]);
  const [shippingCapabilities, setShippingCapabilities] = useState<C_Shipping_Capabilites[]>([])
  // Modal states
  const [showContractForm, setShowContractForm] = useState(false);
  const [showShippingCapabilitiesForm, setShowShippingCapabilitiesForm] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  // Basic Details Handlers
  const changeBasicDetails = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCarrierBasicDetails(prev => ({ ...prev, [name]: value }));
  };
  // Contact detail handler
  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCarrierContactInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };
  // Shipping Capability Handler
  const handleShippingCapability = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setShippingCapability((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleRegionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const region = e.target.name;
    if (servedRegion.includes(region)) {
      const newRegions = servedRegion.filter((reg) => reg != region)
      setServedRegion(newRegions)
    }
    else {
      const newRegions = [...servedRegion, region]
      setServedRegion(newRegions)
    }
  };

  const handleChangeServices = (e: React.ChangeEvent<HTMLInputElement>) => {
    const service = e.target.name;
    if (serveServiceType.includes(service)) {
      const newServices = serveServiceType.filter((ser) => ser != service)
      setServiceType(newServices)
    }
    else {
      const newServices = [...serveServiceType, service]
      setServiceType(newServices)
    }
  };

  const handleAddShippingCapabilities = () => {
    const newCapabilities = [...shippingCapabilities,shippingCapability]
    setShippingCapabilities(newCapabilities)
    setShippingCapability({
      avgTransitTime: 0,
      maxVolume: 0,
      maxWeight: 0,
      method: "Air",
      specialRequirements: "",
    })
    setShowShippingCapabilitiesForm(false)
    toast.success("New Capalibity Is Added")
  };

  const resetShippingCapabilityForm = () => {
    setShippingCapability({
      avgTransitTime: 0,
      maxVolume: 0,
      maxWeight: 0,
      method: "Air",
      specialRequirements: "",
    });
    setEditingIndex(null);
    setShowShippingCapabilitiesForm(false);
  };

  const handleEditShippingCapability = (index: number) => {
    const capability = shippingCapabilities?.[index];
    if (capability) {
      setShippingCapability(capability);
      setEditingIndex(index);
      setShowShippingCapabilitiesForm(true);
    }
  };

  const handleDeleteShippingCapability = (index: number) => {
    const newCapabilities = shippingCapabilities?.filter((_, i) => i !== index)
    setShippingCapabilities(newCapabilities);
    toast.success("Shipping capability removed");
  };

  const handleContractDetails = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setContractDetail((prev) => ({
      ...prev,
      [name]: value
    }))
  };

  const handleAddContract = () => {
    const newContractDetails = [...contractDetails, contractDetail]
    setContractDetails(newContractDetails)
    setContractDetail({
      startDate: new Date(),
      endDate: undefined,
      terms: "",
      negotiatedRates: false,
      documentUrl: [],
      renewalTerms: "",
    })
    setShowContractForm(false)
    toast.success("Contract added successfully");
  };

  const handleRemoveContract = (index: number) => {
    setContractDetails(prev => prev.filter((_, i) => i !== index));
    toast.success("Contract removed");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("submitting")
    if(!carrierBasicDetails.name || !carrierBasicDetails.trackingUrl){
      toast.error("Please Provide Carrier Basic Detail")
      return;
    }
    if(!carrierContactInfo.email || !carrierContactInfo.phone || !carrierContactInfo.supportEmail || !carrierContactInfo.website){
      toast.error("Please Provide The Contact Information")
      return;
    }
    if(serveServiceType.length < 1){
      toast.error("Please Select Atleast One Service Type")
      return;
    }
    if(servedRegion.length < 1){
      toast.error("Plese Select Atleast One Region")
      return;
    }
    const carrier = {
      carrierBasicDetails,carrierContactInfo,serveServiceType,servedRegion,contractDetails,shippingCapabilities
    }
    try {
      const response = await fetch("/api/carrier",{
        method:"POST",
        body:JSON.stringify({carrier})
      })
      if(!response.ok){
        const {error} = await response.json()
        toast.error(error)
        return;
      }
      const data = await response.json()
      console.log(data)
      toast.success(data.message)
      router.push(`/pages/carrier/${data.carrier}`)
    } catch (error) {
      
    }
    console.log(carrier)
  };


  return (
    <div className="container mx-auto px-4 py-8">
      <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-900 rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-pink-600 mb-6">Carrier Information</h1>

        {/* Basic Information Section */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-pink-600 mb-4 border-b border-zinc-200 dark:border-zinc-700 pb-2">
            Basic Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {
              Object.entries(carrierBasicDetails).map(([key, value]) => {
                return (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                      {key} <span className="text-pink-600">*</span>
                    </label>

                    <input
                      type="text"
                      name={key}
                      value={value}
                      onChange={changeBasicDetails}
                      placeholder={key}
                      className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100"
                      required
                    />
                  </div>
                )
              })
            }
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-pink-600 mb-4 border-b border-zinc-200 dark:border-zinc-700 pb-2">
            Contact Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {
              Object.entries(carrierContactInfo).map(([key, value]) => {
                return (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                      {key} <span className="text-pink-600">*</span>
                    </label>

                    <input
                      type="text"
                      name={key}
                      value={value}
                      onChange={handleContactChange}
                      placeholder={key}
                      className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100"
                      required
                    />
                  </div>
                )
              })
            }
          </div>
        </div>

        {/* Regions Served Section */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-pink-600 mb-4 border-b border-zinc-200 dark:border-zinc-700 pb-2">
            Regions Served <span className="text-pink-600">*</span>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {REGIONS.map(region => (
              <div key={region} className="flex items-center">
                <input
                  type="checkbox"
                  name={region}
                  id={`region-${region}`}
                  checked={servedRegion?.includes(region) || false}
                  onChange={handleRegionChange}
                  className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-zinc-300 dark:border-zinc-600 rounded"
                />
                <label htmlFor={`region-${region}`} className="ml-2 text-sm text-zinc-700 dark:text-zinc-300">
                  {region}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Service Types Section */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-pink-600 mb-4 border-b border-zinc-200 dark:border-zinc-700 pb-2">
            Service Types <span className="text-pink-600">*</span>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {SERVICE_TYPES.map(service => (
              <div key={service} className="flex items-center">
                <input
                  type="checkbox"
                  name={service}
                  id={`service-${service}`}
                  checked={serveServiceType?.includes(service) || false}
                  onChange={handleChangeServices}
                  className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-zinc-300 dark:border-zinc-600 rounded"
                />
                <label htmlFor={`service-${service}`} className="ml-2 text-sm text-zinc-700 dark:text-zinc-300">
                  {service}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping Capabilities Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4 border-b border-zinc-200 dark:border-zinc-700 pb-2">
            <h2 className="text-lg font-semibold text-pink-600">
              Shipping Capabilities <span className="text-pink-600">*</span>
            </h2>
            <button
              type="button"
              onClick={() => setShowShippingCapabilitiesForm(true)}
              className="flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-md text-sm"
            >
              <FaPlus /> Add Capability
            </button>
          </div>

          {shippingCapabilities?.length ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-700">
                <thead className="bg-zinc-50 dark:bg-zinc-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Method</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Avg Transit Time</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Max Volume</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Max Weight</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-zinc-900 divide-y divide-zinc-200 dark:divide-zinc-700">
                  {shippingCapabilities.map((cap, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-100">{cap.method}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-100">{cap.avgTransitTime} days</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-100">{cap.maxVolume} m³</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-100">{cap.maxWeight} kg</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-100">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditShippingCapability(index)}
                            className="text-pink-600 hover:text-pink-800"
                          >
                            <FaEdit />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteShippingCapability(index)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
              <p className="text-zinc-500 dark:text-zinc-400">No shipping capabilities added yet</p>
            </div>
          )}
        </div>

        {/* Contract Details Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4 border-b border-zinc-200 dark:border-zinc-700 pb-2">
            <h2 className="text-lg font-semibold text-pink-600">Contract Details</h2>
            <button
              type="button"
              onClick={() => setShowContractForm(true)}
              className="flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-md text-sm"
            >
              <FaPlus /> Add Contract
            </button>
          </div>

          {contractDetails.length ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-700">
                <thead className="bg-zinc-50 dark:bg-zinc-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Start Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">End Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Negotiated Rates</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-zinc-900 divide-y divide-zinc-200 dark:divide-zinc-700">
                  {contractDetails.map((contract, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-100">
                        {contract.startDate.toString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-100">
                        {contract.endDate?.toString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-100">
                        {contract.negotiatedRates ? 'Yes' : 'No'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-100">
                        <button
                          type="button"
                          onClick={() => handleRemoveContract(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
              <p className="text-zinc-500 dark:text-zinc-400">No contract details added yet</p>
            </div>
          )}
        </div>

        {/* Form Submission */}
        <div className="flex justify-end gap-4 pt-4 border-t border-zinc-200 dark:border-zinc-700">
          <button
            type="button"
            onClick={() => {
              setContractDetails([]);
            }}
            className="px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md shadow-sm text-sm font-medium text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
          >
            Reset Form
          </button>
          <button
            type="submit"
            className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
          >
            Submit Carrier
          </button>
        </div>
      </form>

      {/* Shipping Capabilities Modal */}
      {showShippingCapabilitiesForm && (
        <div className="fixed inset-0 top-0 h-full w-full bg-zinc-900/50 flex items-center justify-center ">
          <div className="flex w-6xl bg-white p-8 rounded flex-col">
            <div className=" flex items-center pb-4 justify-between border-b-2">
              <h1 className="text-xl text-pink-600 font-bold"> Add Shipping Contract</h1>
              <FaX className="text-xl text-pink-600" onClick={() => setShowContractForm(false)} />
            </div>
            <div className="grid mt-4 grid-cols-1 md:grid-cols-2 gap-6">
              {
                Object.entries(shippingCapability).map(([key, value]) => {
                  if (key === "method") {
                    return (
                      <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                          {key} <span className="text-pink-600">*</span>
                        </label>
                        <select
                          name={key}
                          value={value}
                          onChange={handleShippingCapability}
                          className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100"
                          required
                        >
                          {SHIPPING_METHODS.map(method => (
                            <option key={method} value={method}>{method}</option>
                          ))}
                        </select>
                      </div>
                    )
                  }
                  else {
                    return (
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                          {key} <span className="text-pink-600">*</span>
                        </label>
                        <input
                          type="text"
                          name={key}
                          value={value}
                          onChange={handleShippingCapability}
                          placeholder={key}
                          className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100"
                          required
                        />
                      </div>
                    )
                  }
                })
              }
            </div>
            <div className="flex justify-end gap-4 mt-6">
              <button
                type="button"
                onClick={resetShippingCapabilityForm}
                className="px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md shadow-sm text-sm font-medium text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddShippingCapabilities}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
              >
                {editingIndex !== null ? "Update" : "Add"} Capability
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contract Details Modal */}
      {showContractForm && (
        <div className="fixed inset-0 top-0 h-full w-full bg-zinc-900/50 flex items-center justify-center ">
          <div className="flex w-6xl bg-white p-8 rounded flex-col">
            <div className=" flex items-center pb-4 justify-between border-b-2">
              <h1 className="text-xl text-pink-600 font-bold"> Add Shipping Capabilities</h1>
              <FaX className="text-xl text-pink-600" onClick={() => setShowContractForm(false)} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {
                Object.entries(contractDetail).map(([key, value]) => {
                  if(key === "startDate" || key === "endDate"){
                    return (
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                          {key} <span className="text-pink-600">*</span>
                        </label>
                        <input
                          type="date"
                          name={key}
                          value={value}
                          onChange={handleContractDetails}
                          placeholder={key}
                          className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100"
                          required
                        />
                      </div>
                    )
                  }
                  else{
                    return (
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                          {key} <span className="text-pink-600">*</span>
                        </label>
                        <input
                          type="text"
                          name={key}
                          value={value}
                          onChange={handleContractDetails}
                          placeholder={key}
                          className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100"
                          required
                        />
                      </div>
                    )
                  }
                })
              }
            </div>
            <div className="flex justify-end gap-4 mt-6">
              <button
                type="button"
                onClick={() => setShowContractForm(false)}
                className="px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md shadow-sm text-sm font-medium text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddContract}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
              >
                Add Contract
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}