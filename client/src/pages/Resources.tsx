import { useState } from "react";
import { ResourceItem } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import ResourceCard from "@/components/ResourceCard";
import BreathingModal from "@/components/BreathingModal";

const RESOURCES: ResourceItem[] = [
  {
    id: "breathing",
    icon: "🫁",
    title: "Breathing Exercises",
    description: "Guided breathing techniques to help calm anxiety and reduce stress",
    link: "#",
    type: "internal",
  },
  {
    id: "meditation",
    icon: "🧘‍♀️",
    title: "Meditation",
    description: "Mindfulness and meditation practices for inner peace and clarity",
    link: "https://www.headspace.com",
    type: "external",
  },
  {
    id: "professional",
    icon: "👩‍⚕️",
    title: "Professional Help",
    description: "Find qualified therapists and mental health professionals in your area",
    link: "https://www.psychologytoday.com",
    type: "external",
  },
  {
    id: "support-groups",
    icon: "🤝",
    title: "Support Groups",
    description: "Connect with others who understand your experiences and challenges",
    link: "https://www.nami.org",
    type: "external",
  },
  {
    id: "articles",
    icon: "📚",
    title: "Educational Articles",
    description: "Learn about mental health conditions, coping strategies, and wellness tips",
    link: "https://www.mentalhealth.gov",
    type: "external",
  },
  {
    id: "apps",
    icon: "📱",
    title: "Apps & Tools",
    description: "Helpful mobile apps and digital tools for mental wellness",
    link: "#",
    type: "internal",
  },
];

export default function Resources() {
  const [showBreathingModal, setShowBreathingModal] = useState(false);
  const { toast } = useToast();

  const handleResourceClick = (resource: ResourceItem) => {
    if (resource.id === "breathing") {
      setShowBreathingModal(true);
    } else if (resource.id === "apps") {
      toast({
        title: "Coming Soon!",
        description: "Check back later for recommended mental health apps.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Mental Health Resources
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Find helpful tools and support for your wellbeing journey
          </p>
        </div>

        {/* Emergency Resources */}
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-6 mb-8">
          <div className="flex items-center mb-4">
            <svg className="w-8 h-8 text-red-500 mr-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
            </svg>
            <h2 className="text-xl font-semibold text-red-700 dark:text-red-400">
              Crisis Support
            </h2>
          </div>
          <p className="text-red-600 dark:text-red-300 mb-4">
            If you're in crisis or having thoughts of self-harm, please reach out for immediate help:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                National Suicide Prevention Lifeline
              </h3>
              <p className="text-teal-600 dark:text-teal-400 font-mono text-lg">
                988
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Crisis Text Line
              </h3>
              <p className="text-teal-600 dark:text-teal-400 font-mono text-lg">
                Text HOME to 741741
              </p>
            </div>
          </div>
        </div>

        {/* Resource Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESOURCES.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              onClick={() => handleResourceClick(resource)}
            />
          ))}
        </div>
      </div>

      {/* Breathing Exercise Modal */}
      <BreathingModal
        isOpen={showBreathingModal}
        onClose={() => setShowBreathingModal(false)}
      />
    </div>
  );
}
