import { FiArrowRight } from "react-icons/fi";

interface Props {
  asset: string;
  assetCode: string;
  reportDate: string;
  closeDate: string;
}

const IncidentAssetCard: React.FC<Props> = ({
  asset,
  assetCode,
  reportDate,
  closeDate,
}) => {
  return (
    <div className="bg-white rounded-xl shadow p-4 relative">
      <button className="absolute top-3 right-3 bg-gray-200 rounded p-1">
        <FiArrowRight size={14} />
      </button>

      <div className="space-y-2 text-sm">
        <p><b>Asset name</b> : {asset}</p>
        <p><b>Asset code</b> : {assetCode}</p>
        <p><b>Start Date</b> : {reportDate}</p>
        <p><b>Clear Date</b> : {closeDate}</p>
      </div>
    </div>
  );
};

export default IncidentAssetCard;
