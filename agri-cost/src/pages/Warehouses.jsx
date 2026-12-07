import Navbar from "../components/Navbar";
import WarehouseCard from "../components/WarehouseCard";
import market1 from '../assets/market1.avif';
import market2 from '../assets/market2.webp';
import market3 from '../assets/market3.jpg';
import market4 from '../assets/market4.jpg';
import market5 from '../assets/market5.jpg';


export default function Warehouses() {
return (
<>
<Navbar />
<div className="container warehouse-grid">
<WarehouseCard name="Thoraipakkam warehouse" image={market1} time="🕑20 mins | 8.8 km" items="600+ Products"/>
<WarehouseCard name="Navallur warehouse" image={market2} time="🕑15 mins | 5 km" items="500+ Products"/>
<WarehouseCard name="Kelambakkam warehouse" image={market3} time="🕑10 mins | 3.8 km" items="400+ Products"/>
<WarehouseCard name="Broadway warehouse" image={market4} time="🕑90 mins | 40.3 km" items="800+ Products"/>
<WarehouseCard name="Velachery warehouse" image={market5} time="🕑120 mins | 60.8 km" items="200+ Products"/>
</div>
</>
);
}