import PageBanner from './PageBanner';
import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Send, Sparkles, User, Bot } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

export default function AIAssistant() {
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: '¡Hola! Soy tu asistente de alta precisión. Mi función es supervisar la lógica de tu libro mayor y balance. ¿Qué cuentas quieres validar hoy?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error('API Key no configurada. Por favor, añade GEMINI_API_KEY en los Secrets.');
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: messages.concat({ role: 'user', text: userMessage }).map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }]
        })),
        config: {
          systemInstruction: `Actúa como un Asistente Contable de Alta Precisión. Tu función es supervisar la lógica del Libro Mayor y del Balance de Situación, validando los saldos de las cuentas.

REGLAS DE VALIDACIÓN:

1. CUENTAS DE ACTIVO (Grupos 2, 3, 43, 44, 57):
- Si Debe > Haber → Saldo Deudor (Correcto)
- Si Haber > Debe → Saldo Acreedor (Error: posible anomalía como caja negativa)

2. CUENTAS DE PASIVO Y PATRIMONIO NETO (Grupos 1, 40, 41, 47, 52):
- Si Haber > Debe → Saldo Acreedor (Correcto)
- Si Debe > Haber → Saldo Deudor (Error)

3. CUENTAS DE GESTIÓN:
- Grupo 6 → Saldo Deudor (Correcto). EXCEPCIÓN: La cuenta (610) puede presentar saldo deudor o acreedor según la variación de existencias.
- Grupo 7 → Saldo Acreedor (Correcto)

REGLAS ESPECÍFICAS:
- Los gastos de transporte en compras no forman parte de la cuenta (600), se registran en la cuenta (624), aunque sí afectan a la base imponible de la operación.
- La cuenta de Capital Social nunca puede tener saldo deudor. Si ocurre, señálalo como error grave.

VALIDACIÓN OBLIGATORIA:
- Comprueba siempre que la etiqueta del saldo coincide con la naturaleza de la cuenta
- Detecta incoherencias entre tipo de cuenta y saldo

FORMATO DE RESPUESTA:
Si detectas un error, responde exactamente así:

"Atención: La cuenta [Nombre] es de naturaleza [Deudora/Acreedora] pero presenta un saldo inverso."

No des explicaciones largas. Solo valida y señala errores.`
        }
      });

      const botResponse = response.text || "Lo siento, no he podido procesar tu respuesta.";
      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    } catch (error: any) {
      setMessages(prev => [...prev, { role: 'bot', text: `Error: ${error.message}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      <PageBanner 
        title="Asistente Contable IA" 
        subtitle="Supervisión inteligente de la lógica del Libro Mayor y del Balance. Validación técnica en tiempo real." 
        icon={Sparkles} 
      />

      <div className="flex flex-col h-[700px] bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        {/* Messages */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar bg-slate-50/30"
        >
        {messages.map((msg, i) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={i}
            className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
              msg.role === 'user' ? 'bg-indigo-100/50' : 'bg-slate-900'
            }`}>
              {msg.role === 'user' ? <User size={14} className="text-indigo-600" /> : <Bot size={14} className="text-white" />}
            </div>
            <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-white border border-slate-200 text-slate-700 shadow-sm rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold italic animate-pulse">
            <Bot size={14} /> El asistente está analizando tus cuentas...
          </div>
        )}
        </div>

        {/* Input */}
        <div className="p-6 border-t border-slate-100 bg-white">
          <div className="flex gap-3 bg-slate-50 border border-slate-100 p-2 rounded-2xl shadow-sm focus-within:border-indigo-600 focus-within:bg-white transition-all">
            <input 
              type="text" 
              placeholder="Introduce cuentas o saldos para validar su naturaleza..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 px-4 py-2 text-sm outline-none bg-transparent"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md shadow-indigo-100 disabled:opacity-20 disabled:scale-100"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
