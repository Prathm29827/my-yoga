import React, { useState } from "react";

const QuestionBox = () => {
    const [question, setQuestion] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [userAnswer, setUserAnswer] = useState("");
    const [attempts, setAttempts] = useState(0);
    const [feedback, setFeedback] = useState("");

    // Simple Q&A dictionary
    const qaBank = {
        "is yoga good for stress?": "Yes",
        "is yoga only for flexible people?": "No",
        "is yoga a workout?": "Yes",
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setAttempts(0);
        setFeedback("");
    };

    const handleAnswerCheck = () => {
        const normalizedQ = question.toLowerCase().trim();
        const correctAnswer = qaBank[normalizedQ];

        if (!correctAnswer) {
            setFeedback("❌ Sorry, this question is not in our system.");
            return;
        }

        if (userAnswer === correctAnswer) {
            setFeedback(`✅ Correct! The answer is: ${correctAnswer}`);
        } else {
            const newAttempts = attempts + 1;
            setAttempts(newAttempts);

            if (newAttempts < 3) {
                setFeedback(
                    `❌ Wrong answer. You have ${3 - newAttempts} attempt(s) left.`
                );
            } else {
                setFeedback(`❌ Out of attempts! The correct answer is: ${correctAnswer}`);
            }
        }
    };

    return (
        <section className="bg-white rounded-lg shadow-md p-6 text-center">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Ask a Question! <span>🙋</span>
            </h2>

            {/* Question Input */}
            {!submitted ? (
                <form onSubmit={handleSubmit} className="flex gap-2 justify-center">
                    <input
                        type="text"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="Type your question here..."
                        className="border rounded-lg p-2 w-2/3 text-sm"
                        required
                    />
                    <button
                        type="submit"
                        className="bg-purple-500 text-white px-4 rounded-lg hover:bg-purple-600"
                    >
                        Submit
                    </button>
                </form>
            ) : (
                <div className="space-y-4">
                    <p className="font-medium text-gray-700">
                        Q: {question}
                    </p>

                    {/* Dropdown for Yes/No */}
                    <div className="flex gap-2 justify-center">
                        <select
                            value={userAnswer}
                            onChange={(e) => setUserAnswer(e.target.value)}
                            className="border rounded-lg p-2 text-sm"
                        >
                            <option value="">Select Yes/No</option>
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                        </select>
                        <button
                            onClick={handleAnswerCheck}
                            className="bg-purple-500 text-white px-4 rounded-lg hover:bg-purple-600"
                            disabled={!userAnswer}
                        >
                            Check
                        </button>
                    </div>

                    {/* Feedback */}
                    {feedback && (
                        <p
                            className={`text-sm font-medium ${feedback.includes("Correct")
                                    ? "text-green-600"
                                    : "text-red-600"
                                }`}
                        >
                            {feedback}
                        </p>
                    )}

                    {/* Reset Button */}
                    <button
                        onClick={() => {
                            setSubmitted(false);
                            setQuestion("");
                            setUserAnswer("");
                            setAttempts(0);
                            setFeedback("");
                        }}
                        className="text-xs text-gray-500 underline mt-2"
                    >
                        Ask another question
                    </button>
                </div>
            )}
        </section>
    );
};

export default QuestionBox;
