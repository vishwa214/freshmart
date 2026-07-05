function OrderTracking({
  status,
}) {
  const steps = [
    {
      name: "Pending",
      icon: "📦",
    },
    {
      name: "Packed",
      icon: "📋",
    },
    {
      name: "Shipped",
      icon: "🚚",
    },
    {
      name: "Delivered",
      icon: "✅",
    },
  ];

  const currentStep =
    steps.findIndex(
      (step) =>
        step.name === status
    );

  return (
    <div className="mt-6">
      <h3 className="font-bold text-lg mb-4">
        Order Tracking
      </h3>

      <div className="flex justify-between items-center relative">
        {steps.map(
          (step, index) => (
            <div
              key={step.name}
              className="flex flex-col items-center flex-1"
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center text-xl shadow ${
                  index <= currentStep
                    ? "bg-green-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                {step.icon}
              </div>

              <p
                className={`mt-2 text-sm font-semibold ${
                  index <= currentStep
                    ? "text-green-600"
                    : "text-gray-400"
                }`}
              >
                {step.name}
              </p>
            </div>
          )
        )}
      </div>

      <div className="w-full bg-gray-200 h-2 rounded-full mt-6">
        <div
          className="bg-green-600 h-2 rounded-full transition-all duration-700"
          style={{
            width:
              currentStep === 0
                ? "25%"
                : currentStep === 1
                ? "50%"
                : currentStep === 2
                ? "75%"
                : "100%",
          }}
        />
      </div>
    </div>
  );
}

export default OrderTracking;