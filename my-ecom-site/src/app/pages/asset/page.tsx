// pages/assets/[id].tsx
import { useRouter } from 'next/router';
import { FaMapMarkerAlt, FaDollarSign, FaCalendarAlt, FaTools, FaFileAlt } from 'react-icons/fa';
import dbConnect from '@/lib/dbConnect';
import Asset from '@/models/schemas/Assets';

interface Asset {
  _id: string;
  name: string;
  serialNumber: string;
  assetsType: string;
  assetCategory: string;
  ownershipStatus: string;
  description: string;
  purchasedDate?: string;
  acquisitionCost?: number;
  leaseStartDate?: string;
  leaseEndDate?: string;
  leaseCostMonthly?: number;
  currentValue: number;
  currency: string;
  status: string;
  condition: string;
  // Add other fields as needed
}

const AssetDetails = ({ asset }: { asset: Asset }) => {
  const router = useRouter();

  if (router.isFallback) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
      {/* Header */}
      <header className="p-6 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-pink-600">Asset Details</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column - Main Info */}
          <div className="md:col-span-2">
            <div className="rounded-lg p-6 bg-white dark:bg-zinc-800 shadow-lg">
              <h2 className="text-xl font-semibold mb-4">{asset.name}</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-pink-600">#</span>
                  <span>{asset.serialNumber}</span>
                </div>
                <div className="flex gap-4">
                  <span className="px-3 py-1 rounded-full text-sm bg-zinc-200 dark:bg-zinc-700">
                    {asset.assetsType}
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm bg-zinc-200 dark:bg-zinc-700">
                    {asset.assetCategory}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    asset.status === 'active' ? 'bg-green-500' : 'bg-red-500'
                  } text-white`}>
                    {asset.status}
                  </span>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400">{asset.description}</p>
              </div>
            </div>

            {/* Financial Info */}
            <div className="mt-6 rounded-lg p-6 bg-white dark:bg-zinc-800 shadow-lg">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FaDollarSign className="text-pink-600" /> Financial Details
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Current Value</p>
                  <p className="font-semibold">{asset.currentValue} {asset.currency}</p>
                </div>
                {asset.ownershipStatus === 'owned' && (
                  <div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">Acquisition Cost</p>
                    <p className="font-semibold">{asset.acquisitionCost} {asset.currency}</p>
                  </div>
                )}
                {asset.ownershipStatus === 'leased' && (
                  <div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">Monthly Lease</p>
                    <p className="font-semibold">{asset.leaseCostMonthly} {asset.currency}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Quick Info */}
          <div className="space-y-6">
            {/* Status Card */}
            <div className="rounded-lg p-6 bg-white dark:bg-zinc-800 shadow-lg">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FaTools className="text-pink-600" /> Status
              </h3>
              <div className="space-y-2">
                <p>Ownership: <span className="font-medium">{asset.ownershipStatus}</span></p>
                <p>Condition: <span className="font-medium">{asset.condition}</span></p>
                {asset.purchasedDate && (
                  <p className="flex items-center gap-2">
                    <FaCalendarAlt className="text-pink-600" />
                    Purchased: {new Date(asset.purchasedDate).toLocaleDateString()}
                  </p>
                )}
                {asset.leaseStartDate && (
                  <p className="flex items-center gap-2">
                    <FaCalendarAlt className="text-pink-600" />
                    Lease: {new Date(asset.leaseStartDate).toLocaleDateString()} - 
                    {new Date(asset.leaseEndDate).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>

            {/* Location Card */}
            <div className="rounded-lg p-6 bg-white dark:bg-zinc-800 shadow-lg">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FaMapMarkerAlt className="text-pink-600" /> Location
              </h3>
              {/* Add location details here if available */}
              <p className="text-zinc-600 dark:text-zinc-400">Location data coming soon</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex gap-4">
          <button className="bg-pink-600 text-white px-6 py-2 rounded-lg hover:bg-pink-700 transition-colors">
            Edit Asset
          </button>
          <button className="bg-zinc-200 dark:bg-zinc-700 px-6 py-2 rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors">
            View Documents
          </button>
        </div>
      </main>
    </div>
  );
};

export async function getServerSideProps(context: any) {
  const { id } = context.params;
  
  try {
    await dbConnect();
    const asset = await Asset.findOne({ _id: id });
    
    if (!asset) {
      return { notFound: true };
    }

    return {
      props: {
        asset: JSON.parse(JSON.stringify(asset)), // Convert MongoDB document to plain object
      },
    };
  } catch (error) {
    console.error(error);
    return { notFound: true };
  }
}

export default AssetDetails;