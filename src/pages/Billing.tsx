import { useState } from "react";
import { 
  FaCrown, 
  FaRocket, 
  FaStar, 
  FaBolt,
  FaGem,
  FaCreditCard,
  FaClockRotateLeft,
  FaShield
} from "react-icons/fa6";
import { HiOutlineSparkles, HiOutlineLightBulb } from "react-icons/hi2";
import { BsCheckCircleFill, BsXCircle } from "react-icons/bs";
import { IoInfinite } from "react-icons/io5";

interface PricingPlan {
  name: string;
  price: number;
  period: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  bgGradient: string;
  features: { text: string; included: boolean }[];
  popular?: boolean;
}

const pricingPlans: PricingPlan[] = [
  {
    name: "Free",
    price: 0,
    period: "forever",
    description: "Perfect for getting started",
    icon: <FaStar className="w-6 h-6" />,
    color: "text-gray-400",
    bgGradient: "from-gray-600 to-gray-700",
    features: [
      { text: "3 Roadmaps", included: true },
      { text: "Basic Templates", included: true },
      { text: "Community Support", included: true },
      { text: "Progress Tracking", included: true },
      { text: "AI Content Generation", included: false },
      { text: "Collaboration Features", included: false },
      { text: "Export to PDF", included: false },
      { text: "Priority Support", included: false },
    ],
  },
  {
    name: "Pro",
    price: 9.99,
    period: "month",
    description: "Best for individuals",
    icon: <FaRocket className="w-6 h-6" />,
    color: "text-blue-400",
    bgGradient: "from-blue-500 to-cyan-500",
    popular: true,
    features: [
      { text: "Unlimited Roadmaps", included: true },
      { text: "All Templates", included: true },
      { text: "Priority Support", included: true },
      { text: "Progress Tracking", included: true },
      { text: "AI Content Generation", included: true },
      { text: "Collaboration (5 users)", included: true },
      { text: "Export to PDF", included: true },
      { text: "Custom Branding", included: false },
    ],
  },
  {
    name: "Enterprise",
    price: 29.99,
    period: "month",
    description: "For teams & organizations",
    icon: <FaCrown className="w-6 h-6" />,
    color: "text-amber-400",
    bgGradient: "from-amber-500 to-orange-500",
    features: [
      { text: "Unlimited Roadmaps", included: true },
      { text: "All Templates", included: true },
      { text: "24/7 Priority Support", included: true },
      { text: "Advanced Analytics", included: true },
      { text: "Unlimited AI Generation", included: true },
      { text: "Unlimited Collaboration", included: true },
      { text: "Export All Formats", included: true },
      { text: "Custom Branding", included: true },
    ],
  },
];

const billingHistory = [
  { id: 1, date: "Nov 15, 2025", amount: 9.99, status: "Paid", plan: "Pro" },
  { id: 2, date: "Oct 15, 2025", amount: 9.99, status: "Paid", plan: "Pro" },
  { id: 3, date: "Sep 15, 2025", amount: 9.99, status: "Paid", plan: "Pro" },
];

function Billing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [currentPlan] = useState("Pro");

  const getAdjustedPrice = (price: number) => {
    if (billingCycle === "yearly" && price > 0) {
      return (price * 10).toFixed(2); // 2 months free
    }
    return price.toFixed(2);
  };

  return (
    <div className="min-h-screen bg-[#0F1415] text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#00FFD1]/20 to-transparent blur-3xl rounded-full" />
        
        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6 animate-fade-in-down">
            <FaGem className="w-4 h-4 text-[#00FFD1]" />
            <span className="text-sm font-medium">Pricing & Plans</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Choose Your <span className="bg-gradient-to-r from-[#00FFD1] to-[#00A3FF] bg-clip-text text-transparent">Plan</span>
          </h1>
          
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-fade-in-up animate-delay-100">
            Unlock your full learning potential with our flexible pricing plans
          </p>

          {/* Billing Cycle Toggle */}
          <div className="inline-flex items-center gap-4 p-1.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                billingCycle === "monthly"
                  ? "bg-gradient-to-r from-[#00FFD1] to-[#00A3FF] text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                billingCycle === "yearly"
                  ? "bg-gradient-to-r from-[#00FFD1] to-[#00A3FF] text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Yearly
              <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">
                Save 17%
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          {pricingPlans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-6 transition-all duration-300 hover:scale-105 ${
                plan.popular
                  ? "bg-gradient-to-b from-white/15 to-white/5 border-2 border-[#00FFD1]/50"
                  : "bg-white/5 border border-white/10"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-[#00FFD1] to-[#00A3FF] rounded-full text-black text-sm font-semibold flex items-center gap-2">
                  <HiOutlineSparkles className="w-4 h-4" />
                  Most Popular
                </div>
              )}

              {/* Current Plan Badge */}
              {currentPlan === plan.name && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full font-medium">
                  Current Plan
                </div>
              )}

              {/* Plan Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${plan.bgGradient} flex items-center justify-center mb-4`}>
                {plan.icon}
              </div>

              {/* Plan Info */}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-4">{plan.description}</p>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">
                    ${getAdjustedPrice(plan.price)}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-gray-400">
                      /{billingCycle === "yearly" ? "year" : plan.period}
                    </span>
                  )}
                </div>
                {billingCycle === "yearly" && plan.price > 0 && (
                  <p className="text-green-400 text-sm mt-1">
                    2 months free!
                  </p>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    {feature.included ? (
                      <BsCheckCircleFill className="w-5 h-5 text-green-400 flex-shrink-0" />
                    ) : (
                      <BsXCircle className="w-5 h-5 text-gray-600 flex-shrink-0" />
                    )}
                    <span className={feature.included ? "text-gray-300" : "text-gray-500"}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-r from-[#00FFD1] to-[#00A3FF] text-black hover:shadow-lg hover:shadow-[#00FFD1]/20"
                    : currentPlan === plan.name
                    ? "bg-white/10 text-white cursor-default"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
                disabled={currentPlan === plan.name}
              >
                {currentPlan === plan.name ? "Current Plan" : plan.price === 0 ? "Get Started" : "Upgrade Now"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Features Comparison */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm mb-4">
            <HiOutlineLightBulb className="w-4 h-4" />
            Why Upgrade?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Unlock Powerful Features
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Get access to advanced tools and features to supercharge your learning journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#00FFD1]/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4">
              <FaBolt className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">AI-Powered Content</h3>
            <p className="text-gray-400 text-sm">
              Generate comprehensive learning content with our advanced AI assistant
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#00FFD1]/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
              <IoInfinite className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Unlimited Roadmaps</h3>
            <p className="text-gray-400 text-sm">
              Create as many roadmaps as you need without any restrictions
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#00FFD1]/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-4">
              <FaShield className="w-6 h-6 text-green-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Priority Support</h3>
            <p className="text-gray-400 text-sm">
              Get faster responses and dedicated support from our team
            </p>
          </div>
        </div>
      </div>

      {/* Billing History */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
              <FaClockRotateLeft className="w-6 h-6 text-[#00FFD1]" />
              Billing History
            </h2>
            <p className="text-gray-400">View your past transactions</p>
          </div>
          <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2">
            <FaCreditCard className="w-4 h-4" />
            Manage Payment Method
          </button>
        </div>

        <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left px-6 py-4 text-gray-400 font-medium">Date</th>
                <th className="text-left px-6 py-4 text-gray-400 font-medium">Plan</th>
                <th className="text-left px-6 py-4 text-gray-400 font-medium">Amount</th>
                <th className="text-left px-6 py-4 text-gray-400 font-medium">Status</th>
                <th className="text-right px-6 py-4 text-gray-400 font-medium">Invoice</th>
              </tr>
            </thead>
            <tbody>
              {billingHistory.map((item) => (
                <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">{item.date}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm">
                      {item.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4">${item.amount.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-2 text-green-400">
                      <BsCheckCircleFill className="w-4 h-4" />
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[#00FFD1] hover:underline text-sm">
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ or Help Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-[#00FFD1]/10 to-[#00A3FF]/10 rounded-3xl p-8 md:p-12 border border-[#00FFD1]/20 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Need Help Choosing?
          </h2>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto">
            Our team is here to help you find the perfect plan for your needs. 
            Contact us for personalized recommendations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-6 py-3 bg-gradient-to-r from-[#00FFD1] to-[#00A3FF] text-black rounded-xl font-semibold hover:shadow-lg hover:shadow-[#00FFD1]/20 transition-all duration-300">
              Contact Sales
            </button>
            <button className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-medium transition-all duration-300">
              View FAQ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Billing;
