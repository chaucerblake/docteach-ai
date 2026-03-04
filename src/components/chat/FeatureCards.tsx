"use client";

export function FeatureCards() {
  const features = [
    {
      icon: "🖼️",
      title: "Image Generator",
      description: "Create high-quality images instantly from text.",
      badge: "Create Image",
    },
    {
      icon: "📊",
      title: "AI Presentation",
      description: "Turn ideas into engaging, professional presentations.",
      badge: "Make Slides",
    },
    {
      icon: "</>",
      title: "Dev Assistant",
      description: "Generate clean, production ready code in seconds.",
      badge: "Generate Code",
    },
  ];

  return (
    <div className="mx-auto grid max-w-3xl grid-cols-3 gap-4 px-6 pb-4">
      {features.map((feature) => (
        <div
          key={feature.title}
          className="rounded-xl border border-border bg-bg-card p-4 transition-colors hover:border-accent-purple/30"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-lg">{feature.icon}</span>
            <span className="rounded-full bg-bg-input px-2 py-0.5 text-[10px] text-text-muted">
              {feature.badge}
            </span>
          </div>
          <h3 className="text-sm font-medium text-text-primary">
            {feature.title}
          </h3>
          <p className="mt-1 text-xs text-text-muted">{feature.description}</p>
        </div>
      ))}
    </div>
  );
}
