import { Card } from "@/components/ui/card";
import { FileText, Users, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";

const QuickActions = () => {
  const navigate = useNavigate();
  
  const actions = [
    {
      icon: FileText,
      title: "Open Applications",
      description: "Apply for upcoming tests",
      color: "from-blue-500 to-cyan-500",
      href: "/dashboard/apply"
    },
    {
      icon: Users,
      title: "Roll Number Slips",
      description: "Download your admit cards",
      color: "from-purple-500 to-pink-500",
      href: "/slips"
    },
    {
      icon: Award,
      title: "All Results",
      description: "Check test results",
      color: "from-amber-500 to-orange-500",
      href: "/results"
    }
  ];

  return (
    <section className="py-12 -mt-20 relative z-30">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {actions.map((action, index) => (
            <div
              key={index}
              onClick={() => navigate(action.href)}
              className="group"
            >
              <Card className="p-8 text-center transition-all duration-300 hover:shadow-[var(--shadow-hover)] cursor-pointer bg-gradient-to-br hover:scale-105">
                <div className={`mx-auto w-20 h-20 rounded-full bg-gradient-to-br ${action.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                  <action.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{action.title}</h3>
                <p className="text-muted-foreground">{action.description}</p>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickActions;
