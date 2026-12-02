import { ScoreRing } from "../ScoreRing/ScoreRing";
import { ClassificationPill, type Classification } from "../ClassificationPill/ClassificationPill";
import { ReasonChip, type ReasonTone } from "../ReasonChip/ReasonChip";
import { ImageIcon } from "../../design-system/icons";
import "./OpportunityCard.css";

export interface OpportunityCardProps {
  name: string;
  priceLabel: string;
  score: number;
  classification: Classification;
  reasons: { tone: ReasonTone; label: string }[];
  onClick?: () => void;
}

export function OpportunityCard({
  name,
  priceLabel,
  score,
  classification,
  reasons,
  onClick,
}: OpportunityCardProps) {
  return (
    <button type="button" className="opp-card" onClick={onClick}>
      <div className="opp-thumb">
        <ImageIcon size={18} />
      </div>

      <div className="opp-top">
        <span className="opp-name">{name}</span>
        <ScoreRing score={score} />
      </div>

      <div className="chip-row">
        {reasons.map((reason) => (
          <ReasonChip key={reason.label} tone={reason.tone}>
            {reason.label}
          </ReasonChip>
        ))}
      </div>

      <div className="opp-top">
        <span className="opp-price">{priceLabel}</span>
        <ClassificationPill value={classification} />
      </div>
    </button>
  );
}
