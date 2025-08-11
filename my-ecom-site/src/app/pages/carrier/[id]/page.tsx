"use client"
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ICarrier } from '@/models/schemas/Carrier';
import { 
  FiTruck, FiDollarSign, FiActivity, FiMapPin, 
  FiMail, FiPhone, FiGlobe, FiCalendar, 
  FiCheckCircle, FiXCircle, FiBarChart2, 
  FiAlertTriangle, FiArrowLeft, FiExternalLink,
  FiClock, FiPackage, FiFileText, FiPercent
} from 'react-icons/fi';

export default function CarrierProfile() {
  const router = useRouter();
  const { id } = useParams();
  const [carrier, setCarrier] = useState<ICarrier | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCarrier = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const response = await fetch(`/api/carrier/${id}`);
        if (!response.ok) throw new Error('Failed to fetch carrier data');
        const data = await response.json();
        setCarrier(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch carrier data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCarrier();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-zinc-50 dark:bg-zinc-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-600 mx-auto mb-4"></div>
          <p className="text-zinc-600 dark:text-zinc-400">Loading carrier details...</p>
        </div>
      </div>
    );
  }

  if (error || !carrier) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-zinc-50 dark:bg-zinc-900 p-4">
        <div className="max-w-md w-full bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6 text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/30 mb-4">
            <FiAlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
          </div>
          <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-100 mb-2">
            {error || 'Carrier not found'}
          </h2>
          <button 
            onClick={() => router.back()}
            className="mt-4 px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-lg transition-colors flex items-center justify-center mx-auto"
          >
            <FiArrowLeft className="mr-2" />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-700/50 overflow-hidden">
          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400">
                    <FiTruck className="h-6 w-6" />
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zinc-800 dark:text-zinc-100">
                    {carrier.name}
                  </h1>
                </div>
                
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    carrier.isActive 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                      : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                  }`}>
                    {carrier.isActive ? (
                      <FiCheckCircle className="mr-1.5 h-4 w-4" />
                    ) : (
                      <FiXCircle className="mr-1.5 h-4 w-4" />
                    )}
                    {carrier.isActive ? 'Active' : 'Inactive'}
                  </span>
                  
                  <span className="inline-flex items-center text-sm text-zinc-500 dark:text-zinc-400">
                    <FiCalendar className="mr-1.5 h-4 w-4" />
                    Last updated: {new Date(carrier.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              
              {carrier.trackingUrl && (
                <a 
                  href={carrier.trackingUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2.5 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
                >
                  <FiExternalLink className="mr-2 -ml-1 h-4 w-4" />
                  Track Shipments
                </a>
              )}
            </div>
            
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-zinc-50 dark:bg-zinc-700/30 p-4 rounded-lg border border-zinc-100 dark:border-zinc-700/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400">
                    <FiMapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Regions Served</h3>
                    <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {carrier.regionsServed.join(', ')}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-zinc-50 dark:bg-zinc-700/30 p-4 rounded-lg border border-zinc-100 dark:border-zinc-700/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                    <FiPackage className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Service Types</h3>
                    <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {carrier.serviceTypes.join(', ')}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-zinc-50 dark:bg-zinc-700/30 p-4 rounded-lg border border-zinc-100 dark:border-zinc-700/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                    <FiClock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">On-Time Delivery</h3>
                    <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {carrier.performanceMetrics.onTimeDeliveryRate}%
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-zinc-50 dark:bg-zinc-700/30 p-4 rounded-lg border border-zinc-100 dark:border-zinc-700/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                    <FiBarChart2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Total Shipments</h3>
                    <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {carrier.totalShipments}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Contact Information */}
          <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-700/50 overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400">
                  <FiMail className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">Contact Information</h2>
              </div>
              
              <div className="space-y-4">
                {carrier.contactInfo?.email && (
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-md bg-zinc-100 dark:bg-zinc-700/50 text-zinc-600 dark:text-zinc-300">
                      <FiMail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Email</p>
                      <p className="text-sm text-zinc-900 dark:text-zinc-100">{carrier.contactInfo.email}</p>
                    </div>
                  </div>
                )}
                
                {carrier.contactInfo?.phone && (
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-md bg-zinc-100 dark:bg-zinc-700/50 text-zinc-600 dark:text-zinc-300">
                      <FiPhone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Phone</p>
                      <p className="text-sm text-zinc-900 dark:text-zinc-100">{carrier.contactInfo.phone}</p>
                    </div>
                  </div>
                )}
                
                {carrier.contactInfo?.website && (
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-md bg-zinc-100 dark:bg-zinc-700/50 text-zinc-600 dark:text-zinc-300">
                      <FiGlobe className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Website</p>
                      <a 
                        href={carrier.contactInfo.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-pink-600 dark:text-pink-400 hover:underline"
                      >
                        {carrier.contactInfo.website}
                      </a>
                    </div>
                  </div>
                )}
                
                {carrier.contactInfo?.address && (
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-md bg-zinc-100 dark:bg-zinc-700/50 text-zinc-600 dark:text-zinc-300">
                      <FiMapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Address</p>
                      <p className="text-sm text-zinc-900 dark:text-zinc-100">{carrier.contactInfo.address}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Shipping Capabilities */}
          <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-700/50 overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400">
                  <FiTruck className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">Shipping Capabilities</h2>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-700">
                  <thead className="bg-zinc-50 dark:bg-zinc-700/30">
                    <tr>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Method</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Max Weight</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Avg Transit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700">
                    {carrier.shippingCapabilities.map((cap, index) => (
                      <tr key={index} className="hover:bg-zinc-50 dark:hover:bg-zinc-700/20">
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-zinc-900 dark:text-zinc-100">{cap.method}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-zinc-500 dark:text-zinc-400">{cap.maxWeight}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-zinc-500 dark:text-zinc-400">{cap.avgTransitTime} days</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-700/50 overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400">
                  <FiActivity className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">Performance Metrics</h2>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-900/30 p-4 rounded-xl border border-pink-100 dark:border-pink-900/30">
                  <p className="text-xs font-medium text-pink-800 dark:text-pink-200">On-Time Delivery</p>
                  <p className="text-2xl font-bold text-pink-600 dark:text-pink-400 mt-1">
                    {carrier.performanceMetrics.onTimeDeliveryRate}%
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/30 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30">
                  <p className="text-xs font-medium text-blue-800 dark:text-blue-200">Avg Transit Time</p>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">
                    {carrier.performanceMetrics.avgTransitTime} days
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-900/30 p-4 rounded-xl border border-red-100 dark:border-red-900/30">
                  <p className="text-xs font-medium text-red-800 dark:text-red-200">Damage Rate</p>
                  <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-1">
                    {carrier.performanceMetrics.damageRate}%
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-700/20 dark:to-zinc-700/30 p-4 rounded-xl border border-zinc-100 dark:border-zinc-700/30">
                  <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">Last Updated</p>
                  <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300 mt-1">
                    {new Date(carrier.performanceMetrics.lastUpdated).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Rate Structure */}
          <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-700/50 overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400">
                  <FiDollarSign className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">Rate Structure</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 rounded-lg bg-zinc-50 dark:bg-zinc-700/30">
                  <div className="flex items-center gap-3">
                    <FiDollarSign className="h-4 w-4 text-pink-600 dark:text-pink-400" />
                    <span className="text-sm text-zinc-700 dark:text-zinc-300">Base Rate</span>
                  </div>
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {carrier.rateStructure.baseRate} {carrier.rateStructure.currency}
                  </span>
                </div>
                
                <div className="flex justify-between items-center p-3 rounded-lg bg-zinc-50 dark:bg-zinc-700/30">
                  <div className="flex items-center gap-3">
                    <FiPackage className="h-4 w-4 text-pink-600 dark:text-pink-400" />
                    <span className="text-sm text-zinc-700 dark:text-zinc-300">Weight Rate</span>
                  </div>
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {carrier.rateStructure.weightRate} {carrier.rateStructure.currency}
                  </span>
                </div>
                
                <div className="flex justify-between items-center p-3 rounded-lg bg-zinc-50 dark:bg-zinc-700/30">
                  <div className="flex items-center gap-3">
                    <FiPackage className="h-4 w-4 text-pink-600 dark:text-pink-400" />
                    <span className="text-sm text-zinc-700 dark:text-zinc-300">Volume Rate</span>
                  </div>
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {carrier.rateStructure.volumeRate} {carrier.rateStructure.currency}
                  </span>
                </div>
                
                {carrier.rateStructure.minimumCharge && (
                  <div className="flex justify-between items-center p-3 rounded-lg bg-zinc-50 dark:bg-zinc-700/30">
                    <div className="flex items-center gap-3">
                      <FiDollarSign className="h-4 w-4 text-pink-600 dark:text-pink-400" />
                      <span className="text-sm text-zinc-700 dark:text-zinc-300">Minimum Charge</span>
                    </div>
                    <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {carrier.rateStructure.minimumCharge} {carrier.rateStructure.currency}
                    </span>
                  </div>
                )}
                
                {carrier.rateStructure.fuelSurchargeRate && (
                  <div className="flex justify-between items-center p-3 rounded-lg bg-zinc-50 dark:bg-zinc-700/30">
                    <div className="flex items-center gap-3">
                      <FiPercent className="h-4 w-4 text-pink-600 dark:text-pink-400" />
                      <span className="text-sm text-zinc-700 dark:text-zinc-300">Fuel Surcharge</span>
                    </div>
                    <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {carrier.rateStructure.fuelSurchargeRate}%
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Contract Details */}
          {carrier.contractDetails && carrier.contractDetails.length > 0 && (
            <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-700/50 overflow-hidden lg:col-span-2">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400">
                    <FiFileText className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">Contract Details</h2>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-700">
                    <thead className="bg-zinc-50 dark:bg-zinc-700/30">
                      <tr>
                        <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Start Date</th>
                        <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">End Date</th>
                        <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Status</th>
                        <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Negotiated Rates</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700">
                      {carrier.contractDetails.map((contract, index) => (
                        <tr key={index} className="hover:bg-zinc-50 dark:hover:bg-zinc-700/20">
                          <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-zinc-900 dark:text-zinc-100">
                            {new Date(contract.startDate).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-zinc-500 dark:text-zinc-400">
                            {contract.endDate ? new Date(contract.endDate).toLocaleDateString() : '-'}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-zinc-500 dark:text-zinc-400">
                            {contract.contractStatus || '-'}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-zinc-500 dark:text-zinc-400">
                            {contract.negotiatedRates ? (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                Yes
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-100 text-zinc-800 dark:bg-zinc-700 dark:text-zinc-200">
                                No
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};