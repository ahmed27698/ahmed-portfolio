import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { Send, Sparkles, User, Bot, Loader2 } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
  id: string
}

export default function AiAssistant() {
  const { t } = useTranslation()
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: t('ai.greeting'), id: 'welcome' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const [titleRef, titleInView] = useInView({ threshold: 0.2, triggerOnce: true })

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async (text?: string) => {
    const userMessage = text || input.trim()
    if (!userMessage || loading) return

    const userMsg: Message = { role: 'user', content: userMessage, id: Date.now().toString() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: userMessage }]
        })
      })

      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong')
      }
      
      const reply = data.reply || "I couldn't process that. Please try again."

      setMessages(prev => [...prev, {
        role: 'assistant',
        content: reply,
        id: (Date.now() + 1).toString()
      }])
    } catch (error) {
      console.error('Chat error:', error)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "Sorry, I'm having trouble connecting. Please try again!",
        id: (Date.now() + 1).toString()
      }])
    } finally {
      setLoading(false)
    }
  }

  const suggestions: string[] = t('ai.suggestions', { returnObjects: true }) as string[]

  return (
    <section id="ai" style={{ padding: '120px 24px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: '100px', padding: '4px 16px', marginBottom: '20px',
          }}>
            <Sparkles size={12} color="var(--accent)" />
            <span style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: '600', letterSpacing: '0.05em' }}>
              AI POWERED
            </span>
          </div>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '800',
            letterSpacing: '-0.03em', color: 'var(--text)', marginBottom: '16px',
          }}>
            {t('ai.title')}
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto', lineHeight: '1.7' }}>
            {t('ai.subtitle')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: '24px', overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
          }}
        >
          <div style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', gap: '12px',
            background: 'var(--surface)',
          }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Bot size={20} color="#fff" />
            </div>
            <div>
              <div style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--text)' }}>Ahmed AI</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }} />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Online · Powered by AI</span>
              </div>
            </div>
          </div>

          <div style={{ height: '380px', overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <AnimatePresence initial={false}>
              {messages.map(msg => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 16, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  style={{
                    display: 'flex',
                    justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                    alignItems: 'flex-end', gap: '10px',
                  }}
                >
                  {msg.role === 'assistant' && (
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0,
                      background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Bot size={16} color="#fff" />
                    </div>
                  )}
                  <div style={{
                    maxWidth: '75%',
                    background: msg.role === 'user' ? 'var(--accent)' : 'var(--surface)',
                    color: msg.role === 'user' ? '#fff' : 'var(--text)',
                    border: msg.role === 'user' ? 'none' : '1px solid var(--border)',
                    borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '4px 18px 18px 18px',
                    padding: '12px 16px',
                    fontSize: '0.9rem', lineHeight: '1.6',
                  }}>
                    {msg.content}
                  </div>
                  {msg.role === 'user' && (
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0,
                      background: 'var(--surface)', border: '1px solid var(--border)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'var(--text-secondary)',
                    }}>
                      <User size={16} />
                    </div>
                  )}
                </motion.div>
              ))}
              {loading && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ display: 'flex', alignItems: 'flex-end', gap: '10px' }}
                >
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Bot size={16} color="#fff" />
                  </div>
                  <div style={{
                    background: 'var(--surface)', border: '1px solid var(--border)',
                    borderRadius: '4px 18px 18px 18px', padding: '12px 16px',
                    display: 'flex', gap: '4px', alignItems: 'center',
                    color: 'var(--text-secondary)', fontSize: '0.85rem',
                  }}>
                    <Loader2 size={14} className="animate-spin" />
                    <span>{t('ai.thinking')}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>

          <div style={{
            padding: '12px 20px 0',
            display: 'flex', gap: '8px', flexWrap: 'wrap',
            borderTop: '1px solid var(--border)',
          }}>
            {suggestions.map((s, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.03, borderColor: 'var(--accent)', color: 'var(--accent)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => sendMessage(s)}
                style={{
                  background: 'none', border: '1px solid var(--border)',
                  borderRadius: '20px', padding: '5px 12px',
                  fontSize: '0.75rem', color: 'var(--text-secondary)',
                  cursor: 'pointer', whiteSpace: 'nowrap',
                  transition: 'all 0.2s',
                }}
              >
                {s}
              </motion.button>
            ))}
          </div>

          <div style={{ padding: '16px 20px', display: 'flex', gap: '10px' }}>
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
              placeholder={t('ai.placeholder')}
              style={{
                flex: 1, background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: '12px', padding: '12px 16px',
                color: 'var(--text)', fontSize: '0.9rem',
                outline: 'none',
              }}
              onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
              onBlur={e => (e.target.style.borderColor = 'var(--border)')}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              style={{
                background: input.trim() ? 'var(--accent)' : 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '12px', padding: '12px 16px',
                cursor: input.trim() ? 'pointer' : 'default',
                color: input.trim() ? '#fff' : 'var(--text-muted)',
                display: 'flex', alignItems: 'center',
                transition: 'all 0.2s',
              }}
            >
              <Send size={18} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}