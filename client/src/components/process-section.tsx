import laundromatCornerImg from "@assets/dexter laundromat corner shot_1753409335579.jpg";

export default function ProcessSection() {
  const steps = [
    {
      number: 1,
      title: "Apply & Consult",
      description: "Submit your information through our qualification system. Get instant pre-approval feedback and expert consultation on the best financing options for your specific needs."
    },
    {
      number: 2,
      title: "Review & Approve",
      description: "Review your customized financing options from our 75+ lender network. Get approval decisions within 24 hours with minimal documentation required."
    },
    {
      number: 3,
      title: "Fund & Grow",
      description: "Receive your funding as fast as same-day. Start growing your laundromat business with the working capital or equipment financing you need to succeed."
    }
  ];

  return (
    <section className="py-20 relative">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(249, 250, 251, 0.95), rgba(249, 250, 251, 0.95)), url(${laundromatCornerImg})`
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple 3-Step Process</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional consultation and direct routing to your Nicholas Kremers affiliate applications
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="w-20 h-20 bg-teal-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">{step.number}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
              <p className="text-gray-700 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
