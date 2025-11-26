export default function Footer() {
  return (
    <footer className="bg-[#0a0a0f] border-t border-[#2d2d3d] py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-black text-white uppercase mb-4">Fish It Calculator</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              The most advanced and accurate drop rate calculator for Fish It. 
              Optimize your fishing strategy with our state-of-the-art tools.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-bold text-white uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="/#calculator" className="hover:text-primary transition-colors">Calculator</a></li>
              <li><a href="/#how-to-use" className="hover:text-primary transition-colors">How to Use</a></li>
              <li><a href="/#benefits" className="hover:text-primary transition-colors">Why Use This?</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-500 mb-4">
              <li><a href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="/contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
            <p className="text-xs text-gray-600 leading-relaxed">
              Fish It Calculator is a fan-made tool and is not affiliated with, endorsed, sponsored, or specifically approved by the official game developers.
            </p>
          </div>
        </div>
        
        <div className="border-t border-[#2d2d3d] pt-8 text-center">
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} Fish It Calculator. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
