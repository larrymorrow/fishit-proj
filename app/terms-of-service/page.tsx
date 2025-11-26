import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Terms of Service | Fish It Calculator",
  description: "Terms of Service for Fish It Calculator.",
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-32 px-4 md:px-8 lg:px-12 max-w-4xl mx-auto w-full">
        <div className="glass-panel p-8 md:p-12 rounded-2xl border border-[#2d2d3d]">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-8">Terms of Service</h1>
          
          <div className="space-y-6 text-gray-400">
            <p>Last updated: {new Date().toLocaleDateString()}</p>
            
            <p>
              Please read these terms and conditions carefully before using Our Service.
            </p>

            <h2 className="text-xl font-bold text-white mt-6">Acknowledgment</h2>
            <p>
              These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.
            </p>

            <h2 className="text-xl font-bold text-white mt-6">Links to Other Websites</h2>
            <p>
              Our Service may contain links to third-party web sites or services that are not owned or controlled by the Company.
            </p>
            <p>
              The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services. You further acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods or services available on or through any such web sites or services.
            </p>

            <h2 className="text-xl font-bold text-white mt-6">Termination</h2>
            <p>
              We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions.
            </p>

            <h2 className="text-xl font-bold text-white mt-6">Limitation of Liability</h2>
            <p>
              Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision of this Terms and Your exclusive remedy for all of the foregoing shall be limited to the amount actually paid by You through the Service or 100 USD if You haven't purchased anything through the Service.
            </p>

            <h2 className="text-xl font-bold text-white mt-6">"AS IS" and "AS AVAILABLE" Disclaimer</h2>
            <p>
              The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind. To the maximum extent permitted under applicable law, the Company, on its own behalf and on behalf of its Affiliates and its and their respective licensors and service providers, expressly disclaims all warranties, whether express, implied, statutory or otherwise, with respect to the Service.
            </p>

            <h2 className="text-xl font-bold text-white mt-6">Contact Us</h2>
            <p>
              If you have any questions about these Terms and Conditions, You can contact us:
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
