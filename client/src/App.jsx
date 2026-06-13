import { useState, useEffect } from 'react';

function App() {
  const [candidates, setCandidates] = useState([]);

  // Fetch candidates from the Node backend
  const fetchCandidates = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/candidates');
      const data = await response.json();
      setCandidates(data);
    } catch (error) {
      console.error('Error fetching candidates:', error);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  // Handle the INR 6,000 fee transaction
  const handlePayment = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/pay-fee/${id}`, {
        method: 'POST',
      });
      fetchCandidates(); // Refresh the UI after payment
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <div className="min-h-screen p-8 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-fixed bg-center">
      <div className="max-w-6xl mx-auto">
        
        {/* Glass Header */}
        <header className="mb-12 p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-2xl">
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-100 to-gray-500 bg-clip-text text-transparent">
            Vikas Skilling B2B Portal
          </h1>
          <p className="text-gray-400 mt-2">Corporate Placement & Recruitment Verification</p>
        </header>

        {/* Candidate Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {candidates.length === 0 ? (
            <div className="col-span-full p-6 text-center rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
              <p className="text-gray-400">No candidates available. Awaiting database sync.</p>
            </div>
          ) : (
            candidates.map((candidate) => (
              <div 
                key={candidate._id} 
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300"
              >
                <h2 className="text-xl font-semibold text-white">{candidate.name}</h2>
                <p className="text-sm text-gray-400 mb-4">{candidate.skillTrack}</p>
                
                <div className="flex justify-between items-center mb-6">
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-500/20 text-green-300 border border-green-500/30">
                    {candidate.status}
                  </span>
                  <span className="text-sm font-medium text-gray-300">
                    Risk: {candidate.riskScore}%
                  </span>
                </div>

                {candidate.placementFeePaid ? (
                  <button disabled className="w-full py-2 rounded-lg bg-gray-800 text-gray-500 font-medium cursor-not-allowed border border-gray-700">
                    Fee Paid (Verified)
                  </button>
                ) : (
                  <button 
                    onClick={() => handlePayment(candidate._id)}
                    className="w-full py-2 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                  >
                    Pay ₹6,000 Fee
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;