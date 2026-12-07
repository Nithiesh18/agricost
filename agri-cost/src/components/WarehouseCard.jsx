import "../styles/cards.css";
import { useNavigate } from "react-router-dom";


export default function WarehouseCard({ name,image,time,items }) {
    const navigate = useNavigate();

  const openDetails = () => {
    navigate("/warehouse/:id", {
      state: { name ,time,items}   // ✅ sending warehouse name
    });
  };
return (
<div className="warehouse-card" onClick={openDetails}>
<div className="warehouse-img"><img src={image} alt={name} /></div>
<div className="warehouse-info">
<h4>{name}</h4>
<h5>{items}</h5>
<a href="/warehouse/:id"><button className="view-products">View Products</button></a>
</div>
</div>
);
}


