import React from "react";

const faqs = [
    {
        q: "Do I need to be flexible to start yoga?",
        a: "No. Flexibility is a prerequisite Yoga develops, and you'll naturally become more flexible over time. The goal is progress, not perfection.",
    },
    {
        q: "What should I wear for yoga?",
        a: "Wear comfortable, stretchy clothing that allows you to move freely. Opt for breathable fabrics. Many people prefer to practice barefoot for better grip and balance.",
    },
    {
        q: "How often should I practice yoga?",
        a: "Even a short practice of 10-15 minutes a day can be beneficial. Consistency is key! Aim for 3-5 times a week to start.",
    },
    {
        q: "Is yoga a good workout?",
        a: "Yes. In addition to relaxation and stress reduction, different Yoga styles (e.g. Vinyasa or Ashtanga) can be physically demanding and provide a great full-body workout.",
    },
];

const FAQ = () => {
    return (
        <section className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Your Yoga Questions Answered <span>❓</span>
            </h2>
            <div className="space-y-3">
                {faqs.map((faq, i) => (
                    <div key={i} className="border-b pb-2">
                        <p className="font-semibold text-gray-700">{faq.q}</p>
                        <p className="text-gray-600 text-sm">{faq.a}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FAQ;
