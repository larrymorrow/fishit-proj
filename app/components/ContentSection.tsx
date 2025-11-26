import { Target, Clock, Zap, BarChart3 } from "lucide-react";

export default function ContentSection() {
  return (
    <div className="space-y-20 mt-20">
      {/* How to Use Section */}
      <section id="how-to-use" className="scroll-mt-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-4">
            How to <span className="text-primary">Use</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Master the art of fishing with our simple 3-step process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#13131f] border border-[#2d2d3d] p-6 rounded-2xl relative group hover:border-primary/50 transition-colors">
            <div className="absolute -top-4 -left-4 w-10 h-10 bg-primary rounded-xl flex items-center justify-center font-black text-white shadow-lg shadow-primary/30">1</div>
            <h3 className="text-xl font-bold text-white mb-3 mt-2">Select Your Fish</h3>
            <p className="text-gray-500 text-sm">
              Choose from our comprehensive database of all available fishes, including the latest updates like the Ancient Whale.
            </p>
          </div>

          <div className="bg-[#13131f] border border-[#2d2d3d] p-6 rounded-2xl relative group hover:border-primary/50 transition-colors">
            <div className="absolute -top-4 -left-4 w-10 h-10 bg-secondary rounded-xl flex items-center justify-center font-black text-white shadow-lg shadow-secondary/30">2</div>
            <h3 className="text-xl font-bold text-white mb-3 mt-2">Input Your Stats</h3>
            <p className="text-gray-500 text-sm">
              Enter your current Luck % and average Casts Per Hour. Use our "Luck Helper" to quickly sum up your bonuses.
            </p>
          </div>

          <div className="bg-[#13131f] border border-[#2d2d3d] p-6 rounded-2xl relative group hover:border-primary/50 transition-colors">
            <div className="absolute -top-4 -left-4 w-10 h-10 bg-white rounded-xl flex items-center justify-center font-black text-black shadow-lg shadow-white/30">3</div>
            <h3 className="text-xl font-bold text-white mb-3 mt-2">Analyze Results</h3>
            <p className="text-gray-500 text-sm">
              View detailed probability breakdowns across different models (Linear, Realistic, Conservative) to plan your grind.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="scroll-mt-24">
        <div className="glass-panel rounded-3xl p-8 md:p-12 border border-[#2d2d3d]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-6">
                Why Use <span className="text-secondary">Fish It Calculator?</span>
              </h2>
              <div className="space-y-6">
                <div className="bg-[#13131f] border border-red-500/30 p-4 rounded-xl mb-6">
                  <p className="text-red-400 text-sm font-bold flex items-center gap-2">
                    <span className="text-lg">⚠️</span> Important Disclaimer
                  </p>
                  <p className="text-gray-400 text-xs mt-1">
                    This tool is for the game <strong>"Fish It"</strong>. It is <strong>NOT</strong> for "Fisch". Please ensure you are using this for the correct game to get accurate RNG results.
                  </p>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Precision Accuracy</h4>
                    <p className="text-gray-500 text-sm">
                      Our algorithms are fine-tuned based on verified <strong>Fish It</strong> drop rates.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Time Management</h4>
                    <p className="text-gray-500 text-sm">
                      Stop guessing. Know exactly how long your grind might take and plan your gaming sessions.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Advanced Models</h4>
                    <p className="text-gray-500 text-sm">
                      Compare different probability models to get a complete picture of your chances.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 blur-3xl rounded-full"></div>
              <div className="relative bg-[#0a0a0f] border border-[#2d2d3d] rounded-2xl p-8 text-center">
                <div className="text-6xl mb-4">👑</div>
                <h3 className="text-2xl font-black text-white mb-2">Dominate the Leaderboards</h3>
                <p className="text-gray-500">
                  Join thousands of players who use Fish It Calculator to optimize their strategy and catch the rarest fishes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
