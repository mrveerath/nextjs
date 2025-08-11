import React, { useState, FormEvent } from "react";
import { IExpense, ExpenseType, ExpenseCategory, ICurrency, ExpenseStatus, PaymentMethod } from "@/models/schemas/Expense";
// Assuming these types are imported from their respective files
import { ICompany, IRegions, IWarehouse } from "@/models/Company";
// import { IPerson } from "./Person";
// import { IAdmin } from "../admin.model";
// import { IAssets } from "./Assets";
// import { ILiability } from "./Liabilities";
import { IPerson } from "@/models/schemas/Person";
import { IAdmin } from "@/models/admin.model";
import { IAssets } from "@/models/schemas/Assets";
import { ILiability } from "@/models/schemas/Liabilities";

interface ExpenseFormProps {
  initialData?: Partial<IExpense>;
  onSubmit: (expenseData: Partial<IExpense>) => void;
  companies: ICompany[];
  persons: IPerson[];
  admins: IAdmin[];
  assets: IAssets[];
  liabilities: ILiability[];
  regions: IRegions[];
  warehouses: IWarehouse[];
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({
  initialData = {},
  onSubmit,
  companies,
  persons,
  admins,
  assets,
  liabilities,
  regions,
  warehouses,
}) => {
  const [formData, setFormData] = useState<Partial<IExpense>>({
    name: "",
    description: "",
    amount: 0,
    transactionDate: new Date(),
    frequency: "one_time",
    currency: ICurrency.USD,
    status: ExpenseStatus.PAID,
    expenseType: ExpenseType.OPERATING,
    expenseCategory: ExpenseCategory.SALARIES,
    paidFrom: { method: PaymentMethod.CASH },
    ...initialData,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePaidFromChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      paidFrom: {
        ...prev.paidFrom,
        [name]: value,
      },
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto p-6 bg-white rounded-lg shadow">
      <div className="grid grid-cols-2 gap-4">
        {/* Company */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Company</label>
          <select
            name="company"
            value={formData.company?._id || ""}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            <option value="">Select Company</option>
            {companies.map((company) => (
              <option key={company._id.toString()} value={company._id.toString()}>
                {company.name}
              </option>
            ))}
          </select>
        </div>

        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Expense Name</label>
          <input
            type="text"
            name="name"
            value={formData.name || ""}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
        </div>

        {/* Expense Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Expense Type</label>
          <select
            name="expenseType"
            value={formData.expenseType || ""}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            {Object.values(ExpenseType).map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Expense Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Category</label>
          <select
            name="expenseCategory"
            value={formData.expenseCategory || ""}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            {Object.values(ExpenseCategory).map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Recipient */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Recipient</label>
          <select
            name="recipient"
            value={formData.recipient?._id || ""}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            <option value="">Select Recipient</option>
            {persons.map((person) => (
              <option key={person._id.toString()} value={person._id.toString()}>
                {person.name}
              </option>
            ))}
          </select>
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Amount</label>
          <input
            type="number"
            name="amount"
            value={formData.amount || ""}
            onChange={handleChange}
            required
            min="0"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
        </div>

        {/* Currency */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Currency</label>
          <select
            name="currency"
            value={formData.currency || ""}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            {Object.values(ICurrency).map((curr) => (
              <option key={curr} value={curr}>
                {curr}
              </option>
            ))}
          </select>
        </div>

        {/* Frequency */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Frequency</label>
          <select
            name="frequency"
            value={formData.frequency || ""}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            {["one_time", "monthly", "quarterly", "annually"].map((freq) => (
              <option key={freq} value={freq}>
                {freq}
              </option>
            ))}
          </select>
        </div>

        {/* Transaction Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Transaction Date</label>
          <input
            type="date"
            name="transactionDate"
            value={formData.transactionDate?.toISOString().split("T")[0] || ""}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
        </div>

        {/* Due Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate?.toISOString().split("T")[0] || ""}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Status</label>
          <select
            name="status"
            value={formData.status || ""}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            {Object.values(ExpenseStatus).map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* Payment Method */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Payment Method</label>
          <select
            name="method"
            value={formData.paidFrom?.method || ""}
            onChange={handlePaidFromChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            {Object.values(PaymentMethod).map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <textarea
          name="description"
          value={formData.description || ""}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          rows={3}
        />
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Notes</label>
        <textarea
          name="notes"
          value={formData.notes || ""}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          rows={3}
        />
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Submit Expense
        </button>
      </div>
    </form>
  );
};

export default ExpenseForm;