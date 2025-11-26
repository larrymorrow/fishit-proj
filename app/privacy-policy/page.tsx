import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Privacy Policy | Fish It Calculator",
  description: "Privacy Policy for Fish It Calculator.",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-32 px-4 md:px-8 lg:px-12 max-w-4xl mx-auto w-full">
        <div className="glass-panel p-8 md:p-12 rounded-2xl border border-[#2d2d3d]">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-8">Privacy Policy</h1>
          
          <div className="space-y-6 text-gray-400">
            <p>Last updated: {new Date().toLocaleDateString()}</p>
            
            <p>
              This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.
            </p>

            <h2 className="text-xl font-bold text-white mt-6">Interpretation and Definitions</h2>
            <p>
              The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
            </p>

            <h2 className="text-xl font-bold text-white mt-6">Collecting and Using Your Personal Data</h2>
            <p>
              We do not collect any personal data while you use our calculator. The data you input (such as luck percentage or casts per hour) is processed locally in your browser and is not stored on our servers.
            </p>

            <h3 className="text-lg font-bold text-white mt-4">Usage Data</h3>
            <p>
              Usage Data may be collected automatically when using the Service. Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.
            </p>

            <h2 className="text-xl font-bold text-white mt-6">Cookies and Tracking Technologies</h2>
            <p>
              We use Cookies and similar tracking technologies to track the activity on Our Service and store certain information. Tracking technologies used are beacons, tags, and scripts to collect and track information and to improve and analyze Our Service.
            </p>

            <h2 className="text-xl font-bold text-white mt-6">Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, You can contact us:
            </p>
            <ul className="list-disc pl-6">
              <li>By visiting this page on our website: <a href="https://fishitcalculator.com/contact" className="text-primary hover:underline">https://fishitcalculator.com/contact</a></li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
