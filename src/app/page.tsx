import Link from "next/link";
import { Calculator, FileText, Zap, Droplets, Wind, Wrench, Clock, CheckCircle } from "lucide-react";

export default function Home() {
  const trades = [
    { name: "Handyman", icon: Wrench, description: "General repairs & maintenance" },
    { name: "Electrician", icon: Zap, description: "Electrical installations & repairs" },
    { name: "Plumber", icon: Droplets, description: "Plumbing & pipe work" },
    { name: "HVAC", icon: Wind, description: "Heating & cooling systems" },
  ];

  const benefits = [
    { title: "Professional PDFs", description: "Generate polished, client-ready quotes in seconds" },
    { title: "Mobile-First Design", description: "Create estimates from any device, anywhere" },
    { title: "Save Templates", description: "Reuse your most common quote templates" },
    { title: "Tax Calculations", description: "Automatic tax computation for accurate totals" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Professional Estimates in{" "}
              <span className="text-primary-600">Minutes</span>, Not Weeks
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Stop using pen and paper. QuickQuote helps small contractors create 
              professional PDF quotes that win more jobs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote/new"
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 md:text-lg"
              >
                <FileText className="mr-2 h-5 w-5" />
                Create Your First Quote
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center px-8 py-4 border border-gray-300 text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 md:text-lg"
              >
                See How It Works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trades Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Built for Every Trade
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Specialized templates and fields for your specific trade
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trades.map((trade) => (
              <div
                key={trade.name}
                className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <trade.icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {trade.name}
                </h3>
                <p className="text-sm text-gray-600">{trade.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="how-it-works" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Contractors Choose QuickQuote
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="bg-white rounded-xl p-6 shadow-sm">
                <CheckCircle className="h-8 w-8 text-green-500 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Simple, Affordable Pricing
            </h2>
          </div>
          <div className="max-w-md mx-auto bg-white border-2 border-primary-600 rounded-2xl overflow-hidden">
            <div className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Pro Plan</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">$9.99</span>
                <span className="text-gray-600">/month</span>
              </div>
              <p className="text-gray-600 mb-6">or $99/year (save 17%)</p>
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  Unlimited quotes
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  PDF export
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  Save templates
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  Mobile-friendly
                </li>
              </ul>
              <Link
                href="/quote/new"
                className="block w-full py-3 px-4 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg text-center"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <Calculator className="h-6 w-6 text-primary-400" />
              <span className="ml-2 text-lg font-bold">QuickQuote</span>
            </div>
            <p className="text-gray-400 text-sm">
              © 2026 QuickQuote. Built for contractors, by contractors.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
