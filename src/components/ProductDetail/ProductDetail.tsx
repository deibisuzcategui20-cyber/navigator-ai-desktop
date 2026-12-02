import { Button } from "../Button/Button";
import { ScoreRing } from "../ScoreRing/ScoreRing";
import { ClassificationPill, type Classification } from "../ClassificationPill/ClassificationPill";
import { ReasonChip, type ReasonTone } from "../ReasonChip/ReasonChip";
import { External, ImageIcon, X } from "../../design-system/icons";
import "./ProductDetail.css";

export interface ProductDetailData {
  ranking: number;
  name: string;
  priceLabel: string;
  score: number;
  classification: Classification;
  supplier: string;
  verdict: string;
  reasons: { tone: ReasonTone; label: string }[];
  shippingTime?: string;
  processingTime?: string;
  zendropUrl?: string;
}

interface ProductDetailProps {
  product: ProductDetailData;
  onClose: () => void;
}

export function ProductDetail({ product, onClose }: ProductDetailProps) {
  const hasLogistics = Boolean(product.shippingTime || product.processingTime);

  return (
    <aside className="product-detail">
      <div className="pd-head">
        <span className="tn muted">Oportunidad #{product.ranking}</span>
        <button type="button" className="pd-close" onClick={onClose} aria-label="Cerrar">
          <X size={16} />
        </button>
      </div>

      <div className="pd-hero">
        <ImageIcon size={22} />
      </div>

      <h2 className="pd-name">{product.name}</h2>

      <div className="pd-meta-row">
        <ScoreRing score={product.score} size="lg" />
        <div>
          <ClassificationPill value={product.classification} />
          <p className="muted tn pd-meta-sub">
            {product.priceLabel} · {product.supplier}
          </p>
        </div>
      </div>

      <p className="pd-verdict">{product.verdict}</p>

      <p className="panel-title">Por qué</p>
      <div className="chip-row">
        {product.reasons.map((reason) => (
          <ReasonChip key={reason.label} tone={reason.tone}>
            {reason.label}
          </ReasonChip>
        ))}
      </div>

      {hasLogistics && (
        <>
          <p className="panel-title">Para vender</p>
          {product.shippingTime && (
            <div className="logi-row">
              <span>Envío estimado</span>
              <span>{product.shippingTime}</span>
            </div>
          )}
          {product.processingTime && (
            <div className="logi-row">
              <span>Procesamiento</span>
              <span>{product.processingTime}</span>
            </div>
          )}
        </>
      )}

      <div className="pd-actions">
        <Button
          variant="secondary"
          icon={<External size={13} />}
          disabled={!product.zendropUrl}
          onClick={() => product.zendropUrl && window.open(product.zendropUrl, "_blank")}
        >
          Ver en Zendrop
        </Button>
        <Button variant="rocket">🚀 Crear Negocio con este Producto</Button>
      </div>
    </aside>
  );
}
