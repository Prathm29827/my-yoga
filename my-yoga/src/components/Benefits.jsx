import React from "react";

const Benefits = () => {
    return (
        <section className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
                Why Yoga? Unlock a Healthier, Happier You <span>🧘</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6 items-center">
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li><strong>Boost Flexibility & Strength:</strong> Build your body and mind.</li>
                    <li><strong>Reduce Stress & Anxiety:</strong> Find peace in every breath.</li>
                    <li><strong>Balance Your Mind & Body:</strong> Stand tall in life, not just on the mat.</li>
                    <li><strong>Improve Posture & Balance:</strong> Cultivate calm and control.</li>
                    <li><strong>Support Your Immune System:</strong> Nurture your body’s defenses.</li>
                </ul>

            </div>
        </section>
    );
};

export default Benefits;
