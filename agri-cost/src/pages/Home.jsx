import Navbar from "../components/Navbar";
import CategoryCard from "../components/CategoryCard";
import WarehouseCard from "../components/WarehouseCard";
import "../styles/cards.css";
import vegtable from '../assets/vegetable.jpg';
import fruits from '../assets/fruits.jpg';
import grains from '../assets/grains.jpg';
import dhal from '../assets/dhals.jpg';
import spices from '../assets/spices.jpg';
import essential from '../assets/essentials.jpg';
import banner from '../assets/banner.png';
// import banner2 from '../assets/banner2.avif'
// import banner4 from '../assets/banner4.avif';
// import banner5 from '../assets/banner5.jpg';
import market1 from '../assets/market1.avif';
import market2 from '../assets/market2.webp';
import market3 from '../assets/market3.jpg';
import market4 from '../assets/market4.jpg';
import market5 from '../assets/market5.jpg';
import footer from '../assets/footer.png';
import logo from '../assets/farmer.png';
import { useEffect } from "react";
import { Link } from "react-router-dom";


export default function Home() {

  useEffect(() => {
    if (window.location.hash === "#contact") {
      const section = document.getElementById("contact");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, []);
return (
<>
<Navbar />
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
<input className="search" placeholder="🔍︎    Search for vegetables, fruits, grains and more...." />


{/* <div className="slider">
<div className="slides">
    <img src={banner} alt="Slide1" />
    <img src={banner2} alt="Slide2" />
    <img src={banner4} alt="Slide3" />
    <img src={banner5} alt="Slide4" /> 
</div></div> */}

<div className="banner">
    <img src={banner} alt="" />

</div>

<h2 className="category_txt">Shop by Categories</h2>
<a href="/categories"><h2 className="view_all"><u>View All</u></h2></a>
<div className="category-grid">
<Link to="/warehouses"><CategoryCard  title="Vegetables" image={vegtable} items="120+ Items"/></Link>
<Link to="/warehouses"><CategoryCard title="Fruits" image={fruits} items="60+ Items"/></Link>
<Link to="/warehouses"><CategoryCard title="Grains" image={grains} items="40+ Items"/></Link>
<Link to="/warehouses"><CategoryCard title="Dhals" image={dhal} items="20+ Items"/></Link>
<Link to="/warehouses"><CategoryCard title="Spices" image={spices} items="15+ Items"/></Link>
<Link to="/warehouses"><CategoryCard title="Essentials" image={essential} items="18+ Items"/></Link>

</div>

<h2 className="category_txt">Warehouses</h2>
<Link to="/warehouses"><h2 className="view_all"><u>View All</u></h2></Link>
<div className="warehouse-grid">
<WarehouseCard name="Thoraipakkam warehouse" image={market1} time="🕑20 mins | 8.8 km" items="600+ Products"/>
<WarehouseCard name="Navallur warehouse" image={market2} time="🕑15 mins | 5 km" items="500+ Products"/>
<WarehouseCard name="Kelambakkam warehouse" image={market3} time="🕑10 mins | 3.8 km" items="400+ Products"/>
<WarehouseCard name="Broadway warehouse" image={market4} time="🕑90 mins | 40.3 km" items="800+ Products"/>
<WarehouseCard name="Velachery warehouse" image={market5} time="🕑120 mins | 60.8 km" items="200+ Products"/>
</div>

<section id="contact">
<div className="footer_image">
    <img src={footer} alt="" />
</div>


<div className="footer">
    <img src={logo} alt="" />
    <h1>AGRICOST</h1>

    <ul>
        <span><li>Links</li></span>
        <li>About Us</li>
        <li>Careers</li>
        <li>Team</li>
        <li>Agricost</li>
    </ul>
    <ul>
        <span><li>Contact Us</li></span>
        <li>Help & Support</li>
        <li>Partner with US</li>
        <li>Ride With Us</li>
        <li></li>
        <span><li>Legal</li></span>
        <li>Terms & condition</li>
        <li>Cookie Policy</li>
        <li>Privacy Policy</li>
    </ul>

    <ul>
        <span><li>Social links</li></span>
        <li><i class="fa-solid fa-envelope"></i>agricost2026@gmail.com</li>
        <li><i class="fa-brands fa-instagram"></i>Agri_cost</li>
        <li><i class="fa-brands fa-facebook"></i>Agricost</li>
        <li><i class="fa-brands fa-square-linkedin"></i>Agricost</li>
    </ul>

</div>
</section>

</>
);
}


