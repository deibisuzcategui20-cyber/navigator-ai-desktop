import { useState } from "react";
import { Button } from "../../components/Button/Button";
import { AiBlock, AiPanel } from "../../components/AiPanel/AiPanel";
import { OpportunityCard } from "../../components/OpportunityCard/OpportunityCard";
import { FilterChip } from "../../components/FilterChip/FilterChip";
import { ProductDetail, type ProductDetailData } from "../../components/ProductDetail/ProductDetail";
import { Compass, Folder, Search } from "../../design-system/icons";
import "./Opportunities.css";

interface OpportunitiesProps {
  onSearch: () => void;
  opportunities: ProductDetailData[];
}

export function Opportunities({ onSearch, opportunities }: OpportunitiesProps) {
  const [selected, setSelected] = useState<ProductDetailData | null>(null);
  const hasResults = opportunities.length > 0;

  return (
    <div className="opportunities-screen">
      <div className="opportunities-header">
        <div>
          <p className="opportunities-eyebrow">Navigator AI</p>
          <h1 className="opportunities-title">
            {hasResults ? `${opportunities.length} recomendaciones` : "Todavía no hay oportunidades"}
          </h1>
        </div>
        <Button variant="secondary" icon={<Folder size={15} />} disabled={!hasResults}>
          Abrir carpeta
        </Button>
      </div>

      <div className="opportunities-body">
        <div className="opportunities-main-col">
          {hasResults ? (
            <>
              <div className="opportunities-toolbar">
                <FilterChip active>Todos</FilterChip>
                <FilterChip>Recomendados</FilterChip>
                <FilterChip>Para revisar</FilterChip>
                <FilterChip>Evitar</FilterChip>
              </div>
              <div className="opp-grid">
                {opportunities.map((opportunity) => (
                  <OpportunityCard
                    key={opportunity.ranking}
                    name={opportunity.name}
                    priceLabel={opportunity.priceLabel}
                    score={opportunity.score}
                    classification={opportunity.classification}
                    reasons={opportunity.reasons}
                    onClick={() => setSelected(opportunity)}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="opportunities-empty-state">
              <Compass size={28} />
              <p>
                Todavía no investigaste ningún producto. Iniciá una búsqueda para ver tus
                oportunidades acá.
              </p>
              <Button variant="primary" icon={<Search size={15} />} onClick={onSearch}>
                Buscar Producto Ganador
              </Button>
            </div>
          )}
        </div>

        <AiPanel>
          {hasResults ? (
            <AiBlock label="Resumen" icon={<Search size={11} />}>
              Encontré {opportunities.length} oportunidad{opportunities.length === 1 ? "" : "es"} en
              esta investigación. Abrí cualquiera para ver el detalle completo.
            </AiBlock>
          ) : (
            <AiBlock label="Qué sigue ahora" icon={<Search size={11} />}>
              Todavía no tengo oportunidades para mostrarte. Iniciá tu primera investigación desde
              Inicio y las vas a ver acá apenas termine.
            </AiBlock>
          )}
        </AiPanel>

        {selected && <ProductDetail product={selected} onClose={() => setSelected(null)} />}
      </div>
    </div>
  );
}
