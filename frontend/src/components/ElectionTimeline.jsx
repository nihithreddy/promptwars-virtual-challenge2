import React from 'react';

const steps = [
  { id: 1, title: 'Registration', description: 'Ensure you are eligible and registered to vote.' },
  { id: 2, title: 'Primary Elections', description: 'Parties select their candidates.' },
  { id: 3, title: 'General Election', description: 'The main event where final candidates are chosen.' },
  { id: 4, title: 'Certification', description: 'Official results are verified and finalized.' }
];

const ElectionTimeline = () => {
  return (
    <div className="glass-card" style={{ padding: '30px', marginTop: '40px' }}>
      <h3 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Election Roadmap</h3>
      <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
        <div style={{ 
          position: 'absolute', 
          top: '20px', 
          left: '0', 
          right: '0', 
          height: '2px', 
          background: 'var(--glass-border)',
          zIndex: 0
        }} />
        {steps.map((step, index) => (
          <div key={step.id} style={{ zIndex: 1, textAlign: 'center', flex: 1 }}>
            <div style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '50%', 
              background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 10px',
              fontWeight: 'bold',
              boxShadow: '0 0 15px var(--primary)'
            }}>
              {step.id}
            </div>
            <h4 style={{ fontSize: '1rem' }}>{step.title}</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '5px', padding: '0 10px' }}>{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ElectionTimeline;
