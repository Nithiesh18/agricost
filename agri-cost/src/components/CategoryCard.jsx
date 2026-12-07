import "../styles/cards.css";


export default function CategoryCard({ title ,image,items}) {
return <div className="category-card">
    <div className="categories_img">
        <img src={image} alt={title}/>
    </div>
    <h4>{title}</h4>
    <h5>{items}</h5>
    </div>
    
}