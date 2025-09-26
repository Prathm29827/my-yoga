import React from "react";

const poses = [
    {
        name: "Mountain Pose",
        img: "https://images.pexels.com/photos/317155/pexels-photo-317155.jpeg",
        desc: "The foundation of all standing poses.",
        youtube: "https://www.youtube.com/watch?v=7d_iA1j4VrI",
    },
    {
        name: "Downward-Facing Dog",
        img: "https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg",
        desc: "Stretching, strengthening, and iconic.",
        youtube: "https://www.youtube.com/watch?v=EC7RGJ3DD6A",
    },
    {
        name: "Child’s Pose",
        img: "https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg",
        desc: "A gentle resting posture that calms the mind.",
        youtube: "https://www.youtube.com/watch?v=qYvYsFrTI0U",
    },
    {
        name: "Warrior II",
        img: "https://images.pexels.com/photos/3822087/pexels-photo-3822087.jpeg",
        desc: "Building leg strength and focus, opening hips.",
        youtube: "https://www.youtube.com/watch?v=Kc1j3sItn50",
    },
    {
        name: "Tree Pose",
        img: "https://images.pexels.com/photos/2908175/pexels-photo-2908175.jpeg",
        desc: "Balance and stability with inner stillness.",
        youtube: "https://www.youtube.com/watch?v=pITa40YdC4o",
    },
];

const Poses = () => {
    return (
        <section className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Common Yoga Poses <span>🧎‍♀️</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {poses.map((pose, index) => (
                    <div
                        key={index}
                        className="border rounded-lg shadow-sm overflow-hidden bg-gray-50 flex flex-col"
                    >
                        <img
                            src={pose.img}
                            alt={pose.name}
                            className="h-32 w-full object-cover"
                        />
                        <div className="p-2 text-center flex-1 flex flex-col justify-between">
                            <div>
                                <h3 className="text-sm font-semibold">{pose.name}</h3>
                                <p className="text-xs text-gray-600">{pose.desc}</p>
                            </div>
                            <a
                                href={pose.youtube}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-2 inline-block bg-purple-500 text-white text-xs px-3 py-1 rounded-lg hover:bg-purple-600 transition"
                            >
                                Watch on YouTube ▶
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Poses;
