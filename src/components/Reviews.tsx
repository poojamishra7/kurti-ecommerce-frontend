import React, { useState } from "react";
import { ArrowLeft } from 'lucide-react';
interface ReviewProps {
    onBack: () => void;
}

export default function Reviews({ onBack }: ReviewProps) {
    const [reviews, setReviews] = useState([
        {
            name: "Anjali Sharma",
            rating: 5,
            text: "Loved the fabric quality and fit. Perfect for summer!",
            date: "2025-08-09",
        },
    ]);

    const [form, setForm] = useState({ name: "", rating: 0, text: "" });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (form.rating === 0 || form.text.trim().length < 10) {
            alert("Please provide a rating and a detailed review (min 10 characters).");
            return;
        }

        const newReview = {
            name: form.name || "Anonymous",
            rating: form.rating,
            text: form.text.trim(),
            date: new Date().toISOString().split("T")[0],
        };

        setReviews([newReview, ...reviews]);
        setForm({ name: "", rating: 0, text: "" });
    };

    return (
        <>
            <div className="container mx-auto px-4">
                <button
                    onClick={onBack}
                    className="flex items-center text-[#A83C56] hover:text-[#8d334a] transition-colors duration-300 mb-8 group"
                >
                    <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
                    Back to Shopping
                </button>
            </div>
            <div className="max-w-2xl mx-auto p-4">
                <h2 className="text-2xl font-bold mb-4">Customer Reviews</h2>
                {/* Review Form */}
                <form onSubmit={handleSubmit} className="mb-6 bg-white p-4 rounded-lg shadow">
                    <input
                        type="text"
                        placeholder="Your Name (optional)"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="border p-2 w-full rounded mb-3"
                    />

                    <div className="flex items-center mb-3">
                        <span className="mr-3">Rating:</span>
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                type="button"
                                key={star}
                                onClick={() => setForm({ ...form, rating: star })}
                                className={star <= form.rating ? "text-yellow-500 text-xl" : "text-gray-300 text-xl"}
                            >
                                ★
                            </button>
                        ))}
                    </div>

                    <textarea
                        placeholder="Write your review..."
                        value={form.text}
                        onChange={(e) => setForm({ ...form, text: e.target.value })}
                        className="border p-2 w-full rounded mb-3"
                        rows={4}
                    ></textarea>

                    <button
                        type="submit"
                        className="hover:bg-pink-600 text-white px-4 py-2 rounded" style={{ backgroundColor: '#A83C56' }}>                       Submit Review
                    </button>
                </form>

                {/* Display Reviews */}
                {reviews.length > 0 ? (
                    reviews.map((review, index) => (
                        <div
                            key={index}
                            className="border-b pb-3 mb-3"
                        >
                            <div className="flex items-center mb-1">
                                <strong>{review.name}</strong>
                                <span className="ml-2 text-yellow-500">
                                    {"★".repeat(review.rating)}
                                </span>
                                <span className="ml-2 text-sm text-gray-500">{review.date}</span>
                            </div>
                            <p>{review.text}</p>
                        </div>
                    ))
                ) : (
                    <p>No reviews yet. Be the first to review!</p>
                )}
            </div>
        </>

    );
}
