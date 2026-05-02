import React, { useState, useEffect, useRef } from 'react';
import './index.css';
import ElectionTimeline from './components/ElectionTimeline';

const App = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am your Election Process Assistant. How can I help you understand the election steps and timelines today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: input })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.answer || 'I am sorry, I could not process that.' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Error: Backend unreachable. Make sure the API is running.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <a href="#main-content" className="skip-link">Skip to Content</a>
    <main id="main-content" className="container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="animate-fade-in" style={{ marginBottom: '40px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 800, background: 'linear-gradient(to right, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Election Assistant
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginTop: '10px' }}>Interactive guide to understanding the Indian democratic process</p>
      </header>

      <section className="glass-card animate-fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '500px' }} aria-label="Chat Interface">
        <div className="scroll-container" ref={scrollRef} style={{ flex: 1, padding: '30px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {messages.map((m, i) => (
            <div key={i} style={{ 
              alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
              background: m.role === 'user' ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
              padding: '16px 24px',
              borderRadius: m.role === 'user' ? '24px 24px 4px 24px' : '24px 24px 24px 4px',
              maxWidth: '80%',
              lineHeight: '1.6',
              border: m.role === 'user' ? 'none' : '1px solid var(--glass-border)',
              boxShadow: m.role === 'user' ? '0 10px 20px -5px rgba(99, 102, 241, 0.4)' : 'none'
            }}>
              {m.content}
            </div>
          ))}
          {loading && <div style={{ alignSelf: 'flex-start', color: 'var(--text-muted)' }}>Assistant is typing...</div>}
        </div>

        <div style={{ padding: '20px', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '15px', background: 'rgba(0,0,0,0.2)' }}>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about voter registration, timelines, or steps..."
            aria-label="Ask a question"
            style={{ 
              flex: 1, 
              background: 'rgba(255,255,255,0.05)', 
              border: '1px solid var(--glass-border)', 
              borderRadius: '12px', 
              padding: '12px 20px', 
              color: 'white', 
              outline: 'none',
              transition: 'var(--transition)'
            }}
          />
          <button onClick={handleSend} className="btn-primary" disabled={loading}>
            Send
          </button>
        </div>
      </section>

      <section className="animate-fade-in" style={{ marginTop: '40px' }} aria-label="Election Timeline">
        <ElectionTimeline />
      </section>
    </main>
    </>
  );
};

export default App;
