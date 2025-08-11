import React from 'react';
import { FaTrash, FaEye, FaFileAlt, FaGlobe, FaIdCard, FaBuilding, FaCalendarAlt, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

interface NationalDocument {
  _id: string;
  name: string;
  country: string;
  documentType: string;
  documentNumber: string;
  issuedAuthority: string;
  issuedDate: string;
  documentFileUrl: string[];
  verificationStatus: string;
  remarks: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface NationalDocumentCardProps {
  document: NationalDocument;
  handleDelete?: () => void;
}

const NationalDocumentCard: React.FC<NationalDocumentCardProps> = ({ document, handleDelete }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };


  return (
    <div className="relative max-w-2xl w-full bg-white dark:bg-zinc-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-zinc-700 transition-all hover:shadow-lg">
      {/* Header with status indicator */}
      <div className={`px-6 py-4 ${document.verificationStatus === 'Verified' ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'}`}>
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center">
            <FaIdCard className="mr-2" />
            {document.name}'s {document.documentType}
          </h2>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
            document.verificationStatus === 'Verified' 
              ? 'bg-green-600 text-white' 
              : 'bg-red-600 text-white'
          }`}>
            {document.verificationStatus === 'Verified' ? (
              <FaCheckCircle className="mr-1" />
            ) : (
              <FaTimesCircle className="mr-1" />
            )}
            {document.verificationStatus}
          </span>
        </div>
      </div>

      {/* Document content */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Document Info */}
          <div className="space-y-3">
            <div className="flex items-start">
              <FaGlobe className="mt-1 mr-2 text-gray-500 dark:text-gray-400" />
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Country</p>
                <p className="font-medium">{document.country}</p>
              </div>
            </div>

            <div className="flex items-start">
              <FaFileAlt className="mt-1 mr-2 text-gray-500 dark:text-gray-400" />
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Document Type</p>
                <p className="font-medium">{document.documentType}</p>
              </div>
            </div>

            <div className="flex items-start">
              <FaIdCard className="mt-1 mr-2 text-gray-500 dark:text-gray-400" />
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Document Number</p>
                <p className="font-medium">{document.documentNumber}</p>
              </div>
            </div>
          </div>

          {/* Issuing Info */}
          <div className="space-y-3">
            <div className="flex items-start">
              <FaBuilding className="mt-1 mr-2 text-gray-500 dark:text-gray-400" />
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Issued Authority</p>
                <p className="font-medium">{document.issuedAuthority}</p>
              </div>
            </div>

            <div className="flex items-start">
              <FaCalendarAlt className="mt-1 mr-2 text-gray-500 dark:text-gray-400" />
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Issued Date</p>
                <p className="font-medium">{formatDate(document.issuedDate)}</p>
              </div>
            </div>

            <div className="flex items-start">
              <FaFileAlt className="mt-1 mr-2 text-gray-500 dark:text-gray-400" />
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Document File</p>
                {document.documentFileUrl.length > 0 ? (
                  <a
                    href={document.documentFileUrl[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline flex items-center"
                  >
                    <FaEye className="mr-1" /> View Document
                  </a>
                ) : (
                  <span className="text-gray-500 dark:text-gray-400">No file available</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Remarks */}
        {document.remarks && (
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-zinc-700">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Remarks</p>
            <p className="text-gray-700 dark:text-gray-300">{document.remarks}</p>
          </div>
        )}
        <button onClick={handleDelete} className='flex gap-4 absolute bottom-0 right-0 px-6 py-2 rounded items-center justify-center font-bold bg-pink-600'><FaTrash /> Delete</button>
      </div>

    </div>
  );
};

export default NationalDocumentCard;