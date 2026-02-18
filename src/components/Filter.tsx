import { useEffect, useState } from "react";
import { useCourseStore } from "../store/useCourseStore";
import { useFilterStore } from "../store/useFilterStore";

function Filter() {
    const courses = useCourseStore(state => state.courses);

    
    const setSearchQuery = useFilterStore(state => state.setSearchQuery);
    const category = useFilterStore(state => state.category);
    const setCategory = useFilterStore(state => state.setCategory);

    const [localSearch, setLocalSearch] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearchQuery(localSearch); 
        }, 500);

        return () => clearTimeout(timer); 
    }, [localSearch, setSearchQuery]);

    const categories = courses.reduce<string[]>((acc, c) => {
        if (!acc.includes(c.category)) {
            acc.push(c.category);
        }
        return acc
    }, [])


    return (
        <div className="border border-slate-300 w-60 rounded-lg p-3">
            <div className="w-50">
                <span className="block mb-1 text-sm font-medium">Поиск курса</span>
                <input
                    value={localSearch} 
                    onChange={(e) => setLocalSearch(e.target.value)}
                    type="text"
                    placeholder="Название курса..."
                    className="w-full border border-slate-300 bg-slate-100 rounded-md pl-2 py-1 outline-emerald-500"
                />
            </div>
            <div className="flex gap-1 flex-col items-start">
                <span>Категории</span>
                <button
                    onClick={() => setCategory(null)}
                    className={`text-left w-full border rounded-md pl-2 p-1 ${category === null ? "bg-slate-200" : "border-slate-300"
                        }`}
                >
                    All
                </button>
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`text-left w-full border rounded-md pl-2 p-1 ${category === cat ? "bg-slate-200" : "border-slate-300"}`}
                    >
                        {cat}
                    </button>
                ))}

            </div>
        </div>
    )
}

export default Filter