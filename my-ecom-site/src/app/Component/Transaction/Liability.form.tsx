import React, { useState, useEffect } from 'react';
import { IRegions } from "@/models/Company";
import { IPerson } from "@/models/schemas/Person";
import { IAdmin } from "@/models/admin.model";

interface ILiabilityForm {
  name: string;
  liabilityType: string;
  liabilityCategory: string;
  description: string;
  referenceNumber?: string;
  creditor: string;
  amount: number;
  currency: string;
  interestRate?: number;
  startDate: string;
  dueDate?: string;
  paymentSchedule?: {
    frequency: string;
    amount: number;
    nextPaymentDate?: string;
  };
  status: string;
  relatedEntity?: {
    entityType: string;
    entityId: string;
  };
  region: string;
  filePaths?: string[];
  paidAmount: number;
  updatedBy: string;
  notes?: string;
}

const LiabilityForm: React.FC = () => {
  const [formData, setFormData] = useState<ILiabilityForm>({
    name: '',
    liabilityType: 'current',
    liabilityCategory: 'accounts_payable',
    description: '',
    creditor: '',
    amount: 0,
    currency: 'USD',
    startDate: new Date().toISOString().split('T')[0],
    status: 'active',
    region: '',
    paidAmount: 0,
    updatedBy: '',
    filePaths: [],
  });

  const [imageUrl, setImageUrl] = useState<string>(''); // State for temporary URL input

  const liabilityTypes = ['current', 'long_term', 'contingent', 'lease'];
  const liabilityCategories = [
    'accounts_payable', 'short_term_loan', 'accrued_expenses', 'bank_loan',
    'mortgage', 'bonds_payable', 'lawsuit', 'warranty', 'lease_obligation'
  ];
  const currencies = ['USD', 'EUR', 'GBP', 'INR'];
  const statuses = ['active', 'paid', 'defaulted', 'under_review'];
  const frequencies = ['monthly', 'quarterly', 'annually', 'one_time'];
  const entityTypes = ['Invoice', 'Loan', 'Contract', 'Asset'];

  const [regions, setRegions] = useState<IRegions[]>([]);
  const [creditors, setCreditors] = useState<IPerson[]>([]);
  const [admins, setAdmins] = useState<IAdmin[]>([]);
  const [entities, setEntities] = useState<any[]>([]);
  const [showPaymentSchedule, setShowPaymentSchedule] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setRegions([{ _id: '1', name: 'North Region' }, { _id: '2', name: 'South Region' }]);
      setCreditors([{ _id: '1', firstName: 'John', lastName: 'Doe' }, { _id: '2', firstName: 'Jane', lastName: 'Smith' }]);
      setAdmins([{ _id: '1', name: 'Admin 1' }, { _id: '2', name: 'Admin 2' }]);
    };
    fetchData();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'amount' || name === 'paidAmount' || name === 'interestRate' ? Number(value) : value
    }));
  };

  const handlePaymentScheduleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      paymentSchedule: {
        ...prev.paymentSchedule,
        [name]: name === 'amount' ? Number(value) : value
      }
    }));
  };

  const handleRelatedEntityChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      relatedEntity: {
        ...prev.relatedEntity,
        [name]: value
      }
    }));
  };

  const handleAddImageUrl = () => {
    if (imageUrl.trim()) {
      setFormData(prev => ({
        ...prev,
        filePaths: [...(prev.filePaths || []), imageUrl.trim()]
      }));
      setImageUrl(''); // Clear input after adding
    }
  };

  const handleRemoveImageUrl = (index: number) => {
    setFormData(prev => ({
      ...prev,
      filePaths: prev.filePaths?.filter((_, i) => i !== index)
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.creditor) newErrors.creditor = 'Creditor is required';
    if (formData.amount <= 0) newErrors.amount = 'Amount must be greater than 0';
    if (!formData.startDate) newErrors.startDate = 'Start date is required';
    if (!formData.region) newErrors.region = 'Region is required';
    if (!formData.updatedBy) newErrors.updatedBy = 'Updated by is required';
    if (formData.liabilityType === 'lease' && !formData.relatedEntity?.entityId) {
      newErrors.relatedEntity = 'Related entity is required for lease liabilities';
    }
    if (formData.paidAmount > formData.amount) {
      newErrors.paidAmount = 'Paid amount cannot exceed total amount';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      console.log('Submitting:', formData);
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Liability created successfully!');
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to create liability');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto p-6 bg-zinc-100 dark:bg-zinc-900 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-zinc-800 dark:text-zinc-100">Liability Form</h1>
      
      <form onSubmit={handleSubmit} className="space-y-8 bg-white dark:bg-zinc-800 p-6 rounded-lg shadow-md">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            />
            {errors.name && <p className="text-pink-600 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Liability Type *</label>
            <select
              name="liabilityType"
              value={formData.liabilityType}
              onChange={handleInputChange}
              className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            >
              {liabilityTypes.map(type => (
                <option key={type} value={type}>{type.replace('_', ' ')}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Liability Category *</label>
            <select
              name="liabilityCategory"
              value={formData.liabilityCategory}
              onChange={handleInputChange}
              className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            >
              {liabilityCategories.map(category => (
                <option key={category} value={category}>{category.replace('_', ' ')}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Status *</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            >
              {statuses.map(status => (
                <option key={status} value={status}>{status.replace('_', ' ')}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Creditor and Amount */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Creditor *</label>
            <select
              name="creditor"
              value={formData.creditor}
              onChange={handleInputChange}
              className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            >
              <option value="">Select Creditor</option>
              {creditors.map(creditor => (
                <option key={creditor._id} value={creditor._id}>{creditor.firstName} {creditor.lastName}</option>
              ))}
            </select>
            {errors.creditor && <p className="text-pink-600 text-sm mt-1">{errors.creditor}</p>}
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Amount *</label>
            <div className="flex">
              <select
                name="currency"
                value={formData.currency}
                onChange={handleInputChange}
                className="p-3 border border-zinc-300 dark:border-zinc-600 rounded-l-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
              >
                {currencies.map(currency => (
                  <option key={currency} value={currency}>{currency}</option>
                ))}
              </select>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                className="flex-1 p-3 border border-zinc-300 dark:border-zinc-600 rounded-r-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
                min="0"
                step="0.01"
              />
            </div>
            {errors.amount && <p className="text-pink-600 text-sm mt-1">{errors.amount}</p>}
          </div>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Start Date *</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleInputChange}
              className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            />
            {errors.startDate && <p className="text-pink-600 text-sm mt-1">{errors.startDate}</p>}
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Due Date</label>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate || ''}
              onChange={handleInputChange}
              className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            />
          </div>
        </div>

        {/* Payment Schedule */}
        <div className="border border-zinc-300 dark:border-zinc-600 p-4 rounded-md">
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              id="enablePaymentSchedule"
              checked={showPaymentSchedule}
              onChange={() => setShowPaymentSchedule(!showPaymentSchedule)}
              className="mr-2 h-4 w-4 text-pink-600 border-zinc-300 dark:border-zinc-600 rounded focus:ring-pink-600"
            />
            <label htmlFor="enablePaymentSchedule" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Enable Payment Schedule
            </label>
          </div>

          {showPaymentSchedule && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Frequency</label>
                <select
                  name="frequency"
                  value={formData.paymentSchedule?.frequency || ''}
                  onChange={handlePaymentScheduleChange}
                  className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
                >
                  {frequencies.map(freq => (
                    <option key={freq} value={freq}>{freq.replace('_', ' ')}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Amount</label>
                <input
                  type="number"
                  name="amount"
                  value={formData.paymentSchedule?.amount || 0}
                  onChange={handlePaymentScheduleChange}
                  className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
                  min="0"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Next Payment Date</label>
                <input
                  type="date"
                  name="nextPaymentDate"
                  value={formData.paymentSchedule?.nextPaymentDate || ''}
                  onChange={handlePaymentScheduleChange}
                  className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
                />
              </div>
            </div>
          )}
        </div>

        {/* Related Entity */}
        {formData.liabilityType === 'lease' && (
          <div className="border border-zinc-300 dark:border-zinc-600 p-4 rounded-md">
            <h3 className="text-lg font-medium mb-4 text-zinc-800 dark:text-zinc-200">Related Entity (Required for Lease)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Entity Type</label>
                <select
                  name="entityType"
                  value={formData.relatedEntity?.entityType || ''}
                  onChange={handleRelatedEntityChange}
                  className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
                >
                  <option value="">Select Entity Type</option>
                  {entityTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Entity</label>
                <select
                  name="entityId"
                  value={formData.relatedEntity?.entityId || ''}
                  onChange={handleRelatedEntityChange}
                  className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
                >
                  <option value="">Select Entity</option>
                  {entities.map(entity => (
                    <option key={entity._id} value={entity._id}>{entity.name}</option>
                  ))}
                </select>
              </div>
            </div>
            {errors.relatedEntity && <p className="text-pink-600 text-sm mt-1">{errors.relatedEntity}</p>}
          </div>
        )}

        {/* Region and Updated By */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Region *</label>
            <select
              name="region"
              value={formData.region}
              onChange={handleInputChange}
              className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            >
              <option value="">Select Region</option>
              {regions.map(region => (
                <option key={region._id} value={region._id}>{region.name}</option>
              ))}
            </select>
            {errors.region && <p className="text-pink-600 text-sm mt-1">{errors.region}</p>}
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Updated By *</label>
            <select
              name="updatedBy"
              value={formData.updatedBy}
              onChange={handleInputChange}
              className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            >
              <option value="">Select Admin</option>
              {admins.map(admin => (
                <option key={admin._id} value={admin._id}>{admin.name}</option>
              ))}
            </select>
            {errors.updatedBy && <p className="text-pink-600 text-sm mt-1">{errors.updatedBy}</p>}
          </div>
        </div>

        {/* Paid Amount */}
        <div>
          <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Paid Amount</label>
          <input
            type="number"
            name="paidAmount"
            value={formData.paidAmount}
            onChange={handleInputChange}
            className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            min="0"
            step="0.01"
            max={formData.amount}
          />
          {errors.paidAmount && <p className="text-pink-600 text-sm mt-1">{errors.paidAmount}</p>}
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
            Outstanding Balance: {formData.amount - formData.paidAmount}
          </p>
        </div>

        {/* Image URLs */}
        <div>
          <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Image URLs</label>
          <div className="flex items-center space-x-4">
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Enter image URL"
              className="flex-1 p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            />
            <button
              type="button"
              onClick={handleAddImageUrl}
              className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-600 focus:ring-offset-2 focus:ring-offset-zinc-100 dark:focus:ring-offset-zinc-900"
            >
              Add
            </button>
          </div>
          {formData.filePaths && formData.filePaths.length > 0 && (
            <ul className="mt-4 space-y-2">
              {formData.filePaths.map((url, index) => (
                <li key={index} className="flex justify-between items-center p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700">
                  <a href={url} target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:underline truncate max-w-[80%]">
                    {url}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleRemoveImageUrl(index)}
                    className="text-pink-600 hover:text-pink-700 font-medium"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Description and Notes */}
        <div>
          <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            rows={3}
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">Notes</label>
          <textarea
            name="notes"
            value={formData.notes || ''}
            onChange={handleInputChange}
            className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
            rows={3}
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-3 bg-pink-600 text-white rounded-md hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-600 focus:ring-offset-2 focus:ring-offset-zinc-100 dark:focus:ring-offset-zinc-900 disabled:bg-pink-400 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default LiabilityForm;