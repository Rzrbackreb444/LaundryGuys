import { Facebook, Linkedin, Twitter, Zap } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-teal-primary rounded-full flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white leading-none">
                    The Laundromat Financial Group
                  </div>
                  <div className="text-sm text-teal-pale">
                    Commercial Financing Specialists
                  </div>
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Professional commercial financing consultant specializing in laundromat and related industries. All form submissions are stored securely and forwarded directly to Nicholas Kremers for immediate review.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://facebook.com/groups/thelaundromat" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-teal-primary transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-teal-primary transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-teal-primary transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Financing Programs</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-teal-primary transition-colors"
                >
                  Revenue-Based Loans
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-teal-primary transition-colors"
                >
                  Equipment Financing
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-teal-primary transition-colors"
                >
                  SBA Loans
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-teal-primary transition-colors"
                >
                  Startup Loans
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-teal-primary transition-colors"
                >
                  Commercial Mortgages
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Industries Served</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Commercial Laundromats</li>
              <li>Equipment Rental</li>
              <li>Dry Cleaning Services</li>
              <li>Commercial Washing</li>
              <li>Related Industries</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center">
                <span className="mr-2">📞</span>
                <a href="tel:+14798834314" className="hover:text-teal-primary transition-colors">
                  (479) 883-4314
                </a>
              </div>
              <div className="flex items-center">
                <span className="mr-2">✉️</span>
                <a href="mailto:thelaundromatfinancialgroupfb@gmail.com" className="hover:text-teal-primary transition-colors">
                  thelaundromatfinancialgroupfb@gmail.com
                </a>
              </div>
              <div className="flex items-center">
                <span className="mr-2">🌐</span>
                <a 
                  href="https://facebook.com/groups/thelaundromat" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-teal-primary transition-colors"
                >
                  facebook.com/groups/thelaundromat
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} The Laundromat Financial Group. All rights reserved. | Licensed GoKapital Broker Partner | A+ BBB Rating</p>
          <p className="mt-2">Professional consultation services for commercial financing in laundromat and related industries.</p>
        </div>
      </div>
    </footer>
  );
}
