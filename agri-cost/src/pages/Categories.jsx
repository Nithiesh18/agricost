import React from 'react';
import Navbar from '../components/Navbar';
import CategoryCard from '../components/CategoryCard';
import vegtable from '../assets/vegetable.jpg';
import fruits from '../assets/fruits.jpg';
import grains from '../assets/grains.jpg';
import dhal from '../assets/dhals.jpg';
import spices from '../assets/spices.jpg';
import essential from '../assets/essentials.jpg';
import '../styles/categories.css';
import diary from '../assets/diary.jpg';
import dryfruits from '../assets/dryfruits.jpg';
import tea from '../assets/tea.jpg';
import { Link } from 'react-router-dom';

function Categories() {
  return (
    <div>
        <Navbar/>

        <div className="category-grid">
        <Link to ="/warehouses"><CategoryCard  title="Vegetables" image={vegtable} items="120+ Items"/></Link>
        <Link to="/warehouses"><CategoryCard title="Fruits" image={fruits} items="60+ Items"/></Link>
        <Link to="/warehouses"><CategoryCard title="Grains" image={grains} items="40+ Items"/></Link>
        <Link to="/warehouses"><CategoryCard title="Dhals" image={dhal} items="20+ Items"/></Link>
        <Link to="/warehouses"><CategoryCard title="Spices" image={spices} items="15+ Items"/></Link>
        <Link to="/warehouses"><CategoryCard title="Essentials" image={essential} items="18+ Items"/></Link>
        <Link to="/warehouses"><CategoryCard title="Diary" image={diary} items="15+ Items"/></Link>
        <Link to="/warehouses"><CategoryCard title="Dry Fruits" image={dryfruits} items="12+ Items"/></Link>
        <Link to="/warehouses"><CategoryCard title="Tea" image={tea} items="5+ Items"/></Link>
        
        
        </div>

      
    </div>
  )
}

export default Categories
