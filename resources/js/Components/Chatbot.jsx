import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

function normalize(str) {
    return str
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9\s]/g, ' ')
        .trim();
}

function findBestAnswer(question, faq, fallback) {
    const normalizedQuestion = normalize(question);
    const questionWords = normalizedQuestion.split(/\s+/).filter((w) => w.length > 2);

    let bestMatch = null;
    let bestScore = 0;

    faq.forEach((entry) => {
        const normalizedFaqQuestion = normalize(entry.q);
        const faqWords = normalizedFaqQuestion.split(/\s+/).filter((w) => w.length > 2);
        const score = questionWords.filter((w) => faqWords.includes(w)).length;

        if (score > bestScore) {
            bestScore = score;
            bestMatch = entry;
        }
    });

    return bestScore > 0 ? bestMatch.a : fallback;
}

export default function Chatbot() {
    const { t } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([]);
    const messagesEndRef = useRef(null);

    const faq = t('chatbot.faq');

    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setMessages([{ from: 'bot', text: t('chatbot.greeting') }]);
        }
    }, [isOpen]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isOpen]);

    const sendMessage = (text) => {
        const trimmed = text.trim();
        if (!trimmed) return;

        const answer = findBestAnswer(trimmed, faq, t('chatbot.fallback'));

        setMessages((prev) => [
            ...prev,
            { from: 'user', text: trimmed },
            { from: 'bot', text: answer },
        ]);
        setInput('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        sendMessage(input);
    };

    return (
        <>
            {/* Floating Toggle Button */}
            <motion.button
                onClick={() => setIsOpen((prev) => !prev)}
                className="fixed bottom-8 left-8 z-40 bg-begros-orange hover:bg-orange-600 text-white rounded-full p-4 shadow-2xl transition duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Chatbot"
                title={t('chatbot.title')}
            >
                {isOpen ? <X size={26} /> : <MessageCircle size={26} />}
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="fixed bottom-28 left-8 z-40 w-[90vw] max-w-sm h-[70vh] max-h-[560px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200"
                    >
                        {/* Header */}
                        <div className="bg-begros-darkblue text-white px-5 py-4 flex items-center gap-3">
                            <div className="bg-begros-orange rounded-full p-2">
                                <Bot size={20} />
                            </div>
                            <div>
                                <p className="font-semibold leading-tight">{t('chatbot.title')}</p>
                                <p className="text-xs text-gray-300">Begro's Group</p>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-gray-50">
                            {messages.map((msg, i) => (
                                <div
                                    key={i}
                                    className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm leading-relaxed ${
                                            msg.from === 'user'
                                                ? 'bg-begros-orange text-white rounded-br-sm'
                                                : 'bg-white text-begros-darkblue shadow rounded-bl-sm'
                                        }`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Quick Questions */}
                        {messages.length <= 1 && (
                            <div className="px-4 pb-2 flex flex-wrap gap-2 bg-gray-50">
                                {faq.slice(0, 3).map((entry, i) => (
                                    <button
                                        key={i}
                                        onClick={() => sendMessage(entry.q)}
                                        className="text-xs bg-white border border-begros-blue/30 text-begros-blue hover:bg-begros-blue hover:text-white transition px-3 py-1.5 rounded-full"
                                    >
                                        {entry.q}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Input */}
                        <form onSubmit={handleSubmit} className="border-t border-gray-200 p-3 flex gap-2 bg-white">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={t('chatbot.placeholder')}
                                className="flex-1 px-4 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:border-begros-orange"
                            />
                            <button
                                type="submit"
                                className="bg-begros-orange hover:bg-orange-600 text-white p-2.5 rounded-full transition"
                                aria-label={t('chatbot.send')}
                            >
                                <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
