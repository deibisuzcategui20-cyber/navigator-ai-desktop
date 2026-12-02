import { Button } from "../../components/Button/Button";
import { AiBlock, AiPanel } from "../../components/AiPanel/AiPanel";
import { Compass, Search } from "../../design-system/icons";
import "./Home.css";

interface HomeProps {
  onSearch: () => void;
}

export function Home({ onSearch }: HomeProps) {
  return (
    <div className="home-screen">
      <div className="home-header">
        <div>
          <p className="home-eyebrow">Navigator AI</p>
          <h1 className="home-title">Todavía no hiciste ninguna investigación</h1>
        </div>
        <Button variant="primary" icon={<Search size={15} />} onClick={onSearch}>
          Buscar Producto Ganador
        </Button>
      </div>

      <div className="home-body">
        <div className="home-main-col">
          <div className="home-empty-state">
            <Compass size={28} />
            <p>Cuando termine tu primera investigación, tu producto ganador va a aparecer acá.</p>
          </div>
        </div>

        <AiPanel>
          <AiBlock label="Qué sigue ahora" icon={<Search size={11} />}>
            Todavía no investigué nada. Iniciá tu primera búsqueda y te cuento qué encuentro, por
            qué lo recomiendo, y qué haría yo en tu lugar.
          </AiBlock>
        </AiPanel>
      </div>
    </div>
  );
}
