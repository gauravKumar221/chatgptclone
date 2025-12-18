
"use client"
import { useState, useRef, useEffect } from "react"

const Inner = () => {
    const [input, setInput] = useState("")
    const [messages, setMessages] = useState<{role: string, text: string}[]>([])
    const [loading, setLoading] = useState(false)
    const bottomRef = useRef<HTMLDivElement>(null)

    const handleSend = async () => {
        if (!input.trim() || loading) return

        const userMessage = { role: "user", text: input }

        setMessages((prev) => [...prev, userMessage])
        setInput("")
        setLoading(true)

        try {
            const res = await fetch("/api/gemini", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt: input })
            })

            const data = await res.json()

            const aiMessage = {
                role: "ai",
                text: data.text || "No response"
            }

            setMessages((prev) => [...prev, aiMessage])
        } catch (err) {
            setMessages((prev) => [
                ...prev,
                { role: "ai", text: "Something went wrong" }
            ])
        }

        setLoading(false)
    }

    // Auto scroll to bottom
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages])

    return (
        <div className="min-h-screen flex flex-col bg-gray-100">

            {/* CHAT AREA */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                        <div
                            className={`max-w-[75%] px-4 py-3 rounded-2xl shadow
                ${msg.role === "user"
                                    ? "bg-black text-white rounded-br-sm"
                                    : "bg-white text-gray-800 rounded-bl-sm"
                                }`}
                        >
                            {msg.text}
                        </div>
                    </div>
                ))}

                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-white px-4 py-2 rounded-xl shadow">
                            Gemini is typing...
                        </div>
                    </div>
                )}

                <div ref={bottomRef} />
            </div>

            {/* INPUT AREA */}
            <div className="p-4 bg-white border-t flex gap-2">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    className="flex-1 px-4 py-3 border rounded-xl outline-none"
                    placeholder="Ask Gemini..."
                />

                <button
                    onClick={handleSend}
                    disabled={loading}
                    className="px-4 py-3 bg-black text-white rounded-xl disabled:opacity-50"
                >
                    Send
                </button>
            </div>
        </div>
    )
}

export default Inner
