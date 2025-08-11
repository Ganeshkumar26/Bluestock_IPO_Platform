import React from 'react';

interface IPO {
  id: string;
  company_name: string;
  symbol: string;
  price_band: string;
  open_date: string;
  close_date: string;
  issue_size: string;
  issue_type: string;
  listing_date: string;
  status: string;
  logo_url?: string;
}

interface IPOCardProps {
  ipo: IPO;
  onSubscribe: (id: string) => void;
}

const IPOCard: React.FC<IPOCardProps> = ({ ipo, onSubscribe }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start space-x-4 mb-8">
        <div className="flex-shrink-0">
          {ipo.logo_url ? (
            <img 
              src={ipo.logo_url}
              alt={ipo.company_name}
              className="w-12 h-12 rounded-lg object-cover"
            />
          ) : (
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">
                {ipo.company_name.charAt(0)}
              </span>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-2 mb-4">
          <h3 className="text-lg font-semibold text-blue-600">{ipo.company_name}</h3>
          </div>

      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div>
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">PRICE BAND</div>
          <div className="text-sm font-semibold text-gray-900">{ipo.price_band}</div>
        </div>
        <div>
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">OPEN</div>
          <div className="text-sm font-semibold text-gray-900">{ipo.open_date}</div>
        </div>
        <div>
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">CLOSE</div>
          <div className="text-sm font-semibold text-gray-900">{ipo.close_date}</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div>
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">ISSUE SIZE</div>
          <div className="text-sm font-semibold text-gray-900">{ipo.issue_size}</div>
        </div>
        <div>
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">ISSUE TYPE</div>
          <div className="text-sm font-semibold text-gray-900">{ipo.issue_type}</div>
        </div>
        <div>
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">LISTING DATE</div>
          <div className="text-sm font-semibold text-gray-900">{ipo.listing_date}</div>
        </div>
      </div>

      <div className="flex gap-2 mt-4">
  <button
    className="text-blue-600 border border-blue-600 rounded-md px-6 py-2 text-sm font-semibold hover:bg-blue-50 transitionEnd">
    RHP
  </button>
  <button
    onClick={() => onSubscribe(ipo.id)}
    className="bg-red-500 text-white rounded-md px-6 py-2 text-sm font-semibold hover:bg-red-600 transition">
    DRHP
  </button>
</div>
</div>
  );
};

export default IPOCard;