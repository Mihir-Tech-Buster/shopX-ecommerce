import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { fetchAllCategories } from "../services/api";

// Category images (ShopX category icons)
const categoryImages = {
    "Mobiles": "https://cdn-icons-png.flaticon.com/128/0/191.png",
    "Electronics": "https://cdn-icons-png.flaticon.com/128/3659/3659899.png",
    "Fashion": "https://cdn-icons-png.flaticon.com/128/863/863684.png",
    "Sports": "https://cdn-icons-png.flaticon.com/128/857/857492.png",
    "Food": "https://cdn-icons-png.flaticon.com/128/1046/1046784.png",
    "Home": "https://cdn-icons-png.flaticon.com/128/1670/1670080.png",
    "Beauty": "https://cdn-icons-png.flaticon.com/128/1940/1940922.png",
    "Other": "https://cdn-icons-png.flaticon.com/128/679/679922.png"
};

// Hardcoded fallback categories
const fallbackCategories = [
    { name: "Mobiles" },
    { name: "Electronics" },
    { name: "Fashion" },
    { name: "Sports" },
    { name: "Food" }
];

export default function CategoriesBar() {
    const [categories, setCategories] = useState(fallbackCategories);

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const res = await fetchAllCategories();
                const apiCategories = res.data.data.categories;
                if (apiCategories && apiCategories.length > 0) {
                    setCategories(apiCategories);
                }
            } catch (err) {
                // Silently fall back to hardcoded categories
                console.log('Using fallback categories');
            }
        };
        loadCategories();
    }, []);

    return (
        <div className="categories-bar">
            <div className="categories-container" style={{ justifyContent: 'center', gap: '50px' }}>
                {categories.map((cat, index) => (
                    <Link to={`/category/${cat.name}`} key={cat._id || index} className="category-item">
                        <img src={cat.coverImage && cat.coverImage !== 'default-category.jpg' ? cat.coverImage : (categoryImages[cat.name] || categoryImages["Other"])} alt={cat.name} />
                        <span>{cat.name}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
