import AssetImage from './AssetImage';
import DetailsDialog from './DetailsDialog';

export default function AchievementDetailsModal({ achievement, opener, onClosed }) {
  return (
    <DetailsDialog title={achievement.title} closeLabel="Close achievement details" contentLabel="Achievement documentation"
      opener={opener} onClosed={onClosed}>
      {achievement.image && <AssetImage src={achievement.image} alt={achievement.title} className="project-modal-media" hideUnavailable />}
    </DetailsDialog>
  );
}
