import { useEffect, useState } from "react";
import { currencies, IBankAccount } from "@/models/schemas/BankAccount";
import { IAddress } from "@/models/Company";
import AddressForm from "./AddressForm";
import { IPerson } from "@/models/schemas/Person";
import PersonField from "../Fields/PersonField";
import { dummyPersons } from "./lll";
import debounce from "lodash/debounce"; // Ensure lodash is installed: npm i lodash

export default function BankAccountForm(): React.ReactElement {
    const [formData, setFormData] = useState<Partial<IBankAccount>>({
        accountNumber: "",
        currency: "",
        routingNumber: "",
        bankName: "",
        currentBalance: 0,
        swiftCode: "",
        purpose: "",
        accountHolder: undefined,
        accountType: "savings",
        branchName: "",
        branchAddress: {
            street: "",
            city: "",
            state: "",
            country: "",
            postalCode: "",
        },
        isActive: true,
        minimumBalance: 0,
    });

    const [personQuery, setPersonQuery] = useState<string>("");
    const [filteredPersonList, setFilteredPersonList] = useState<IPerson[]>(dummyPersons);
    const [showAccountHolderList, setShowAccountHolderList] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const bankAccountType: string[] = ["savings", "checking", "business", "investment"];

    // Debounced filtering for performance
    const filterPersons = debounce((query: string) => {
        if (query.length === 0) {
            setFilteredPersonList(dummyPersons);
        } else {
            const filtered = dummyPersons.filter((p: IPerson) =>
                `${p.firstName} ${p.lastName}`.toLowerCase().includes(query.toLowerCase()) ||
                p.email.toLowerCase().includes(query.toLowerCase())
            );
            setFilteredPersonList(filtered);
        }
    }, 300);

    useEffect(() => {
        filterPersons(personQuery);
    }, [personQuery]);

    const selectPerson = (person: IPerson) => {
        console.log(person)
        setFormData((prev) => ({ ...prev, accountHolder:person._id  }));
        setPersonQuery(`${person.firstName} ${person.lastName}`);
        setShowAccountHolderList(false);
    };

    const handlePersonChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPersonQuery(e.target.value);
        setFormData((prev) => ({ ...prev, accountHolder:undefined  })); // Reset selection
        setShowAccountHolderList(true);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value === "" ? 0 : Number(value),
        }));
    };

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, checked } = e.target;
        setFormData((prev) => ({ ...prev, [name]: checked }));
    };

    const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            branchAddress: { ...prev.branchAddress, [name]: value } as IAddress,
        }));
    };

    const validateForm = () => {
        if (!formData.accountNumber || formData.accountNumber.length < 8) {
            setError("Account number must be at least 8 characters.");
            return false;
        }
        if (formData.currentBalance! < 0) {
            setError("Current balance cannot be negative.");
            return false;
        }
        if (!formData.bankName || !formData.currency || !formData.purpose) {
            setError("Please fill in all required fields.");
            return false;
        }
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        if (!validateForm()) return;

        try {
            console.log(formData)
            // Simulate API call (replace with actual endpoint)
            const response = await fetch("/api/bank", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            if (!response.ok) throw new Error("Submission failed");
            console.log("Success:", await response.json());
        } catch (err) {
            setError("Failed to submit form. Please try again.");
            console.error(err);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-6 p-6 w-[850px] bg-white dark:bg-zinc-900 rounded-xl shadow-md mx-auto border border-zinc-200 dark:border-zinc-700"
        >
            <h2 className="text-2xl font-bold text-pink-600 dark:text-pink-500 mb-2">
                Bank Account Information
            </h2>

            {error && <p className="text-red-500 dark:text-red-400 text-sm">{error}</p>}

            {/* Account Details */}
            <div className="space-y-4 grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300" htmlFor="accountNumber">
                        Account Number <span className="text-pink-600">*</span>
                    </label>
                    <input
                        type="text"
                        id="accountNumber"
                        name="accountNumber"
                        value={formData.accountNumber}
                        onChange={handleChange}
                        placeholder="1234567890"
                        className="p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                        required
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300" htmlFor="bankName">
                        Bank Name <span className="text-pink-600">*</span>
                    </label>
                    <input
                        type="text"
                        name="bankName"
                        id="bankName"
                        value={formData.bankName}
                        onChange={handleChange}
                        placeholder="Bank Name"
                        className="p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                        required
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300" htmlFor="accountType">
                        Account Type
                    </label>
                    <select
                        name="accountType"
                        id="accountType"
                        value={formData.accountType || ""}
                        onChange={handleChange}
                        className="p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                    >
                        {bankAccountType.map((accountType, index) => (
                            <option key={index} value={accountType} className="dark:bg-zinc-800">
                                {accountType.charAt(0).toUpperCase() + accountType.slice(1)}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300" htmlFor="currency">
                        Currency <span className="text-pink-600">*</span>
                    </label>
                    <select
                        name="currency"
                        id="currency"
                        value={formData.currency}
                        onChange={handleChange}
                        className="p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                        required
                    >
                        <option value="" disabled>Select Currency</option>
                        {currencies.length === 0 ? (
                            <option value="" disabled>No currencies available</option>
                        ) : (
                            currencies.map((currency, index) => (
                                <option key={index} value={currency} className="dark:bg-zinc-800">
                                    {currency}
                                </option>
                            ))
                        )}
                    </select>
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300" htmlFor="currentBalance">
                        Current Balance
                    </label>
                    <input
                        type="number"
                        name="currentBalance"
                        id="currentBalance"
                        value={formData.currentBalance}
                        onChange={handleNumberChange}
                        placeholder="0.00"
                        className="p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                        min="0"
                        step="0.01"
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300" htmlFor="minimumBalance">
                        Minimum Balance
                    </label>
                    <input
                        type="number"
                        name="minimumBalance"
                        id="minimumBalance"
                        value={formData.minimumBalance}
                        onChange={handleNumberChange}
                        placeholder="0.00"
                        className="p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                        min="0"
                        step="0.01"
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300" htmlFor="routingNumber">
                        Routing Number
                    </label>
                    <input
                        type="text"
                        name="routingNumber"
                        id="routingNumber"
                        value={formData.routingNumber || ""}
                        onChange={handleChange}
                        placeholder="123456789"
                        className="p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300" htmlFor="swiftCode">
                        SWIFT/BIC Code
                    </label>
                    <input
                        type="text"
                        name="swiftCode"
                        id="swiftCode"
                        value={formData.swiftCode || ""}
                        onChange={handleChange}
                        placeholder="ABCDEFGH"
                        className="p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                    />
                </div>
            </div>

            {/* Account Holder Section */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-pink-600 dark:text-pink-500">Account Holder</h3>
                <div className="flex flex-col gap-1 relative">
                    <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300" htmlFor="accountHolder">
                        Search Account Holder <span className="text-pink-600">*</span>
                    </label>
                    <input
                        type="text"
                        name="accountHolder"
                        id="accountHolder"
                        value={personQuery}
                        onFocus={() => setShowAccountHolderList(true)}
                        onChange={handlePersonChange}
                        // onBlur={() => setTimeout(() => setShowAccountHolderList(false), 100)}
                        placeholder="Search by name or email..."
                        className="p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                        required
                        aria-autocomplete="list"
                        aria-controls="accountHolderList"
                    />
                    {showAccountHolderList && (
                        <div
                            id="accountHolderList"
                            role="listbox"
                            aria-expanded={showAccountHolderList}
                            className="absolute top-full mt-1 w-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-lg max-h-60 overflow-y-auto z-10"
                        >
                            {filteredPersonList?.length ? (
                                filteredPersonList.map((person: IPerson, index: number) => (
                                    <div
                                        key={index}
                                        role="option"
                                        aria-selected={formData.accountHolder === person._id}
                                        onClick={() => selectPerson(person)}
                                        className="cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-700 p-3 border-b border-zinc-100 dark:border-zinc-700 last:border-0 transition-colors"
                                    >
                                        <PersonField
                                            email={person.email}
                                            firstName={person.firstName}
                                            lastName={person.lastName}
                                            imageUrl={person.imageUrl}
                                        />
                                    </div>
                                ))
                            ) : (
                                <div className="p-3 text-sm text-zinc-500 dark:text-zinc-400">
                                    No matching persons found
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Branch Information */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-pink-600 dark:text-pink-500">Branch Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300" htmlFor="branchName">
                            Branch Name
                        </label>
                        <input
                            type="text"
                            name="branchName"
                            id="branchName"
                            value={formData.branchName || ""}
                            onChange={handleChange}
                            placeholder="Main Branch"
                            className="p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300" htmlFor="purpose">
                            Account Purpose <span className="text-pink-600">*</span>
                        </label>
                        <input
                            type="text"
                            name="purpose"
                            id="purpose"
                            value={formData.purpose}
                            onChange={handleChange}
                            placeholder="Personal, Business, etc."
                            className="p-2.5 bg-zinc-58 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                            required
                        />
                    </div>
                </div>

                <AddressForm
                    city={formData.branchAddress?.city || ""}
                    state={formData.branchAddress?.state || ""}
                    street={formData.branchAddress?.street || ""}
                    country={formData.branchAddress?.country || ""}
                    postalCode={formData.branchAddress?.postalCode || ""}
                    onAddressChange={handleAddressChange}
                />
            </div>

            {/* Status */}
            <div className="flex items-center gap-3">
                <input
                    type="checkbox"
                    name="isActive"
                    id="isActive"
                    checked={formData.isActive}
                    onChange={handleCheckboxChange}
                    className="w-4 h-4 text-pink-600 bg-zinc-100 border-zinc-300 rounded focus:ring-pink-500 dark:ring-offset-zinc-800 dark:bg-zinc-700 dark:border-zinc-600"
                />
                <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300" htmlFor="isActive">
                    Active Account
                </label>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
                <button
                    type="submit"
                    className="px-6 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-medium rounded-lg focus:ring-4 focus:ring-pink-200 dark:focus:ring-pink-800 transition-colors shadow-sm"
                >
                    Create Bank Account
                </button>
            </div>
        </form>
    );
}