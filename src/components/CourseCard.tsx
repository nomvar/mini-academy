import { FaHeart, FaRegHeart } from "react-icons/fa";
import type { Course } from "../store/useCourseStore";
import { useCourseStore } from "../store/useCourseStore";
import { useCartStore } from "../store/useCartStore";

interface Props {
    course: Course;
}

function CourseCard({ course }: Props) {
    const toggle = useCourseStore(state => state.toggleFavorite);
    const addToCart = useCartStore(state => state.addToCart)

    const cart = useCartStore(state => state.cart)
    const addingIds = useCartStore(state => state.addingIds)

    const isInCart = cart.some(c => c.id === course.id)
    const isAdding = addingIds.includes(course.id)

    return (
        <div className={`relative md:w-[calc(33%-8px)] rounded-lg p-3 border border-slate-300 ${course.isFavorite ? ' bg-slate-100 border-2' : ''}  `}>
            <span className="text-slate-400">{course.category}</span>
            <h3 className="text-xl font-bold text-slate-950">{course.title}</h3>
            <p className="text-sm text-slate-600">{course.description}</p>
            <hr className="text-slate-300 my-3" />

            <div className="flex items-center justify-between">
                <p className="text-emerald-500">{course.price} $</p>
                <button
                    disabled={isInCart || isAdding} 
                    onClick={() => addToCart(course)}
                    className={`px-5 py-1 rounded transition-colors ${isInCart
                            ? "bg-slate-700 text-slate-400 cursor-not-allowed"
                            : "bg-slate-950 text-white hover:bg-slate-800 cursor-pointer"
                        }`}
                >
                    {isInCart ? "В корзине" : isAdding ? "..." : "Купить"}
                </button>
            </div>

            <div
                onClick={() => toggle(course.id)}
                className="absolute right-3 top-3 text-xl cursor-pointer text-red-400"
            >
                {course.isFavorite ? <FaHeart /> : <FaRegHeart />}
            </div>
        </div>
    );
}

export default CourseCard;
