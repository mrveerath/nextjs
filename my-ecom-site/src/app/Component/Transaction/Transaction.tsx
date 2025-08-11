import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import axios from "axios";

interface TransactionFormData {
  transactionType: string;
  description: string;
  amount: number;
  currency: string;
  transactionDate: string;
  relatedEntityId: string;
  relatedEntityType: string;
  sourceMethod?: string;
  sourceId?: string;
  sourceType?: string;
  sourceDetails?: string;
  destinationMethod?: string;
  destinationId?: string;
  destinationType?: string;
  destinationDetails?: string;
  notes?: string;
}

const TransactionForm: React.FC = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<TransactionFormData>({
    defaultValues: {
      currency: "USD",
      transactionDate: new Date().toISOString().split("T")[0],
    },
  });

  const transactionType = watch("transactionType");

  const onSubmit: SubmitHandler<TransactionFormData> = async (data) => {
    try {
      const response = await axios.post("/api/transactions", {
        ...data,
        company: "company_id_here", // Replace with actual company ID from context/auth
        updatedBy: "admin_id_here", // Replace with actual admin ID from context/auth
      });
      console.log("Transaction created:", response.data);
      alert("Transaction recorded successfully!");
    } catch (error) {
      console.error("Error creating transaction:", error);
      alert("Failed to record transaction.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-4xl p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Record a Transaction</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Transaction Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Transaction Type</label>
              <select
                {...register("transactionType", { required: "Transaction type is required" })}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
                  errors.transactionType ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select Type</option>
                <option value="asset_purchase">Asset Purchase</option>
                <option value="asset_disposal">Asset Disposal</option>
                <option value="liability_incurred">Liability Incurred</option>
                <option value="liability_payment">Liability Payment</option>
                <option value="income_received">Income Received</option>
                <option value="expense_paid">Expense Paid</option>
              </select>
              {errors.transactionType && (
                <p className="text-red-500 text-xs mt-1">{errors.transactionType.message}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <input
                {...register("description")}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="e.g., Paid utility bill"
              />
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
              <input
                type="number"
                step="0.01"
                {...register("amount", { required: "Amount is required", min: 0 })}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
                  errors.amount ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.amount && <p className="text-red-500 text-xs mt-1">{errors.amount.message}</p>}
            </div>

            {/* Currency */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
              <select
                {...register("currency")}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="INR">INR</option>
              </select>
            </div>

            {/* Transaction Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Transaction Date</label>
              <input
                type="date"
                {...register("transactionDate", { required: "Date is required" })}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
                  errors.transactionDate ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.transactionDate && (
                <p className="text-red-500 text-xs mt-1">{errors.transactionDate.message}</p>
              )}
            </div>

            {/* Related Entity Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Related Entity Type</label>
              <select
                {...register("relatedEntityType", { required: "Entity type is required" })}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
                  errors.relatedEntityType ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select Entity</option>
                <option value="Asset">Asset</option>
                <option value="Liability">Liability</option>
                <option value="Income">Income</option>
                <option value="Expense">Expense</option>
              </select>
              {errors.relatedEntityType && (
                <p className="text-red-500 text-xs mt-1">{errors.relatedEntityType.message}</p>
              )}
            </div>

            {/* Related Entity ID */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Related Entity ID</label>
              <input
                {...register("relatedEntityId", { required: "Entity ID is required" })}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
                  errors.relatedEntityId ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter the entity ID"
              />
              {errors.relatedEntityId && (
                <p className="text-red-500 text-xs mt-1">{errors.relatedEntityId.message}</p>
              )}
            </div>
          </div>

          {/* Source Fields (Conditional) */}
          {(transactionType === "asset_purchase" || transactionType === "expense_paid" || transactionType === "liability_payment") && (
            <div className="border p-4 rounded-lg bg-gray-50">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Source (Paid From)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Method</label>
                  <select
                    {...register("sourceMethod")}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  >
                    <option value="">Select Method</option>
                    <option value="cash">Cash</option>
                    <option value="bank">Bank</option>
                    <option value="credit_card">Credit Card</option>
                    <option value="loan">Loan</option>
                    <option value="check">Check</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source Type</label>
                  <select
                    {...register("sourceType")}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  >
                    <option value="">Select Type</option>
                    <option value="Asset">Asset</option>
                    <option value="Liability">Liability</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source ID</label>
                  <input
                    {...register("sourceId")}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    placeholder="e.g., bank account ID"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Details</label>
                  <input
                    {...register("sourceDetails")}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    placeholder="e.g., Account #1234"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Destination Fields (Conditional) */}
          {(transactionType === "asset_disposal" || transactionType === "income_received") && (
            <div className="border p-4 rounded-lg bg-gray-50">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Destination (Received To)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Method</label>
                  <select
                    {...register("destinationMethod")}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  >
                    <option value="">Select Method</option>
                    <option value="cash">Cash</option>
                    <option value="bank">Bank</option>
                    <option value="credit_card">Credit Card</option>
                    <option value="loan">Loan</option>
                    <option value="check">Check</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Destination Type</label>
                  <select
                    {...register("destinationType")}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  >
                    <option value="">Select Type</option>
                    <option value="Person">Person</option>
                    <option value="Liability">Liability</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Destination ID</label>
                  <input
                    {...register("destinationId")}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    placeholder="e.g., customer ID"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Details</label>
                  <input
                    {...register("destinationDetails")}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    placeholder="e.g., Account #5678"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea
              {...register("notes")}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              placeholder="Additional notes"
              rows={3}
            />
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 transition-all"
            >
              Record Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;