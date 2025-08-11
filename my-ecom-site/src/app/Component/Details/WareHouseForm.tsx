import { useState, useRef } from "react";
import AddressForm from "./AddressForm";
import { IAddress, ICo_Ordinates } from "@/models/Company";
import { FaMinus, FaPlus, FaX } from "react-icons/fa6"; // Updated to FaX from Fa6
import { I_Inventory } from "@/models/inventrylog.model";
import InventoryForm from "./InventoryForm";
import { FaCaretDown } from "react-icons/fa";
import { IWarehouse } from "@/models/Warehouse";

export default function WareHouseForm() {
    // Ref for detecting clicks outside dropdowns
    const regionListRef = useRef<HTMLDivElement>(null);
    const managerListRef = useRef<HTMLDivElement>(null);

    // State for dropdown visibility
    const [showRegionList, setShowRegionList] = useState<boolean>(false);
    const [showListOfManager, setShowListOfManager] = useState<boolean>(false);
    const [warehouseAddress, setWarehouseAddress] = useState<IAddress>({ street: "", city: "", state: "", country: "", postalCode: "" })
    const [warehouseLocation, setWarehouseLocation] = useState<ICo_Ordinates>({ latitude: 0, lognitude: 0 })
    const [warehouseInventories, setWarehouseInventories] = useState<I_Inventory[]>([]);
    const [warehouseAssignedDistricts, setWarehouseAssignedDistricts] = useState<string[]>(Array.from({ length: 4 }, () => ""));
    // State for warehouse details
    const [warehouseDetails, setWarehouseDetails] = useState<Partial<IWarehouse>>({
        name: "",
        headRegion: "",
        districts: warehouseAssignedDistricts,
        address: warehouseAddress,
        location: warehouseLocation,
    });


    // State for inventory modal and form visibility
    const [showInventoryEntries, setShowInventoryEntries] = useState<boolean>(false);
    const [showInventoryForm, setShowInventoryForm] = useState<boolean>(false);
    const [showInventoryList, setShowInventoryList] = useState<boolean>(false)

    // Handle input changes for top-level fields
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setWarehouseDetails((prev) => ({ ...prev, [name]: value }));
    };

    // Handle address changes from AddressForm
    const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setWarehouseAddress((prev: IAddress) => ({
            ...prev,
            address: { ...prev, [name]: value },
        }));
    };
    // Handle location changes
    const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setWarehouseLocation((prev: ICo_Ordinates) => ({
            ...prev,
            location: { ...prev, [name]: value },
        }));
    };
    // Handle adding a new inventory
    const handleAddInventory = (inventory: Partial<I_Inventory>) => {
        setWarehouseInventories((prev: Partial<I_Inventory[]> | any) => ({
            ...prev,
            inventory
        }));
        setShowInventoryForm(false); // Close the inventory form after adding
    };
    const handleRemoveInventory = (index: number) => {
        setWarehouseInventories((prev) => prev.filter((_, i) => i !== index));
    };

    const handleChangeDistrict = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const { name, value } = e.target
        setWarehouseAssignedDistricts((prev) => {
            const updatedDistricts = [...prev];
            updatedDistricts[index] = value;
            return updatedDistricts
        })
    }
    // Click outside handler for dropdowns
    const handleClickOutside = (event: MouseEvent, ref: React.RefObject<HTMLDivElement | null>, setter: (val: boolean) => void) => {
        if (ref.current && !ref.current.contains(event.target as Node)) {
            setter(false);
        }
    };

    // Form submission handler (example)
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Warehouse Data:", warehouseDetails);
        // Add logic to save warehouse data (e.g., API call)
    };

    return (
        <form onSubmit={handleSubmit} className="flex max-w-3xl gap-4 bg-zinc-800 flex-col p-6 min-h-screen">
            {/* Warehouse Header */}
            <h1 className="text-3xl text-pink-600 font-bold">Warehouse</h1>

            {/* Inventory Modal */}
            {showInventoryEntries && (
                <div className="fixed inset-0 flex items-center justify-center bg-zinc-900/50 z-50">
                    <div className="bg-zinc-800 p-6 rounded-lg shadow-lg max-w-4xl w-full relative">
                        {/* Close Button */}
                        <button
                            className="absolute -top-8 -right-8 bg-pink-600 text-white p-2 rounded"
                            onClick={() => setShowInventoryEntries(false)}
                        >
                            <FaX />
                        </button>

                        {/* Inventory List and Add Button */}
                        <div className="flex flex-col gap-4">
                            <h1 className="text-2xl text-pink-600 font-bold">Created Inventories:</h1>
                            <div className="px-4 flex text-white dark:text-zinc-900 gap-4 items-center justify-between p-2 bg-pink-600 rounded">
                                <span className=" font-bold ">Name</span>
                                <span className=" font-bold ">Quantity </span>
                                <span className=" font-bold ">status</span>
                                <span className="font-bold ">Control</span>
                            </div>
                            {warehouseInventories?.length > 0 ? (
                                warehouseInventories.map((inventory, index) => (
                                    <div key={index} className="px-4 flex text-white dark:text-zinc-900 gap-4 items-center justify-between p-2 bg-pink-600 rounded">
                                        <span className=" font-bold ">{inventory?.name}</span>
                                        <span className=" font-bold "> {inventory?.quantity}</span>
                                        <span className=" font-bold ">{inventory?.name}</span>
                                        <button className="p-2 bg-white dark:bg-zinc-900 text-pink-600 "><FaX /></button>
                                    </div>
                                ))
                            ) : (
                                <p className="text-zinc-400">No inventories added yet.</p>
                            )}
                            <button
                                onClick={() => setShowInventoryForm(true)}
                                className="p-2 bg-pink-600 text-white rounded"
                            >
                                Add Inventory
                            </button>


                        </div>

                        {/* Inventory Form Modal */}
                        {showInventoryForm && (
                            <div className="fixed inset-0 flex items-center justify-center bg-zinc-900/50 z-50">
                                <button className="absolute p-2 top-20 right-1/4 bg-pink-600 text-white rounded" onClick={() => setShowInventoryForm(false)}><FaX /></button>
                                <InventoryForm onInventoryAdd={handleAddInventory} />
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Warehouse Name and Region */}
            <div className="w-full flex gap-5">
                <div className="flex flex-col w-full">
                    <label className="text-sm mb-2 text-pink-600 font-bold" htmlFor="wareHouseName">
                        Name
                    </label>
                    <input
                        id="wareHouseName"
                        name="name"
                        value={warehouseDetails.name}
                        onChange={handleInputChange}
                        placeholder="Warehouse Name"
                        type="text"
                        className="p-2 w-full bg-zinc-700 rounded border border-zinc-600 text-zinc-100"
                        required
                    />
                </div>
                <div className="flex flex-col w-full relative">
                    <label className="text-sm mb-2 text-pink-600 font-bold" htmlFor="headRegion">
                        Region
                    </label>
                    <input
                        id="headRegion"
                        name="headRegion"
                        value={warehouseDetails.headRegion}
                        onChange={handleInputChange}
                        onFocus={() => setShowRegionList(true)}
                        placeholder="Search And Select Region"
                        type="text"
                        className="p-2 w-full bg-zinc-700 rounded border border-zinc-600 text-zinc-100"
                        onMouseDown={() => document.addEventListener("mousedown", (e) => handleClickOutside(e, regionListRef, setShowRegionList))}
                    />
                    {showRegionList && (
                        <div
                            ref={regionListRef}
                            className="absolute z-10 top-20 w-full bg-zinc-700 rounded border border-zinc-600 max-h-40 overflow-y-auto"
                        >
                            {/* Placeholder for region list - replace with actual data */}
                            <div className="p-2 text-zinc-100 hover:bg-zinc-600">Region 1</div>
                            <div className="p-2 text-zinc-100 hover:bg-zinc-600">Region 2</div>
                        </div>
                    )}
                </div>
            </div>

            {/* Assigned Districts */}
            <div className="w-full flex flex-col">
                <label className="text-sm mb-2 text-pink-600 font-bold" htmlFor="districts">
                    Assigned Districts
                </label>
                <div className="flex gap-4 w-full">
                    {warehouseDetails?.districts?.map((district, index) => (
                        <input
                            key={index}
                            value={district[index]}
                            name={`districts[${index}]`}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => { handleChangeDistrict(e, index) }}
                            className="p-2 w-full bg-zinc-700 rounded border border-zinc-600 text-zinc-100"
                            type="text"
                            placeholder={`District ${index + 1}`}
                        />
                    ))}
                </div>
            </div>


            {/* Address */}
            <div className="w-full flex flex-col">
                <span className="text-sm mb-2 text-pink-600 font-bold p-2 bg-zinc-700">Address</span>
                <AddressForm
                    country={warehouseAddress.country}
                    onAddressChange={handleAddressChange}
                    postalCode={warehouseAddress.postalCode}
                    state={warehouseAddress.state} // Fixed from postalCode
                    street={warehouseAddress.street}
                    city={warehouseAddress.city}
                />
            </div>

            {/* Location */}
            <div className="w-full flex flex-col">
                <label className="text-sm mb-2 text-pink-600 font-bold" htmlFor="longitude">
                    Location
                </label>
                <div className="flex gap-4 w-full">
                    <input
                        type="text"
                        placeholder="Longitude"
                        name="longitude"
                        id="longitude" // Fixed typo from "lognitude"
                        value={warehouseLocation.lognitude}
                        onChange={handleLocationChange}
                        className="p-2 w-full bg-zinc-700 rounded border border-zinc-600 text-zinc-100"
                    />
                    <input
                        type="text"
                        placeholder="Latitude"
                        name="latitude"
                        id="latitude"
                        value={warehouseLocation.latitude}
                        onChange={handleLocationChange}
                        className="p-2 w-full bg-zinc-700 rounded border border-zinc-600 text-zinc-100"
                    />
                </div>
            </div>

            {/* Inventory List */}
            <div className="w-full flex flex-col">
                <div className="flex items-center justify-between mb-2 p-2 bg-zinc-700">
                    <span className="text-zinc-900 dark:text-white">Inventories</span>
                    <button onClick={() => setShowInventoryList(!showInventoryList)}>{showInventoryList ? <FaMinus /> : <FaPlus />}</button>
                </div>
                {
                    showInventoryList && (
                        <div className="flex flex-col mt-2 gap-4">
                            <div className="px-4 flex text-white dark:text-zinc-900 gap-4 items-center justify-between p-2 bg-pink-600 rounded">
                                <span className=" font-bold ">Name</span>
                                <span className=" font-bold ">Quantity </span>
                                <span className=" font-bold ">status</span>
                                <span className="font-bold ">Control</span>
                            </div>
                            {warehouseInventories.length > 0 ? (
                                warehouseInventories.map((inventory, index) => (
                                    <div key={index} className="px-4 flex text-white dark:text-zinc-900 gap-4 items-center justify-between p-2 bg-pink-600 rounded">
                                        <span className=" font-bold ">{inventory.name}</span>
                                        <span className=" font-bold "> {inventory.quantity}</span>
                                        <span className=" font-bold ">{inventory.name}</span>
                                        <button className="p-2 bg-white dark:bg-zinc-900 text-pink-600 "><FaX /></button>
                                    </div>
                                ))
                            ) : (
                                <p className="text-zinc-400">No inventories added yet.</p>
                            )}
                        </div>
                    )
                }
                <button
                    onClick={() => setShowInventoryEntries(true)}
                    className="p-2 text-sm mt-4 font-bold flex px-6 items-center justify-center gap-2 bg-pink-600 text-white rounded"
                >
                    <FaPlus /> Create Inventories
                </button>
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                className="mt-4 p-2 bg-pink-600 text-white rounded hover:bg-pink-700"
            >
                Save Warehouse
            </button>
        </form >
    );
}