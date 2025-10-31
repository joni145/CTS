import { FileCheck, Users, Building, Calendar } from "lucide-react";

const Statistics = () => {
  const stats = [
    {
      icon: FileCheck,
      number: "30,000+",
      label: "Tests Conducted",
      color: "text-blue-500"
    },
    {
      icon: Users,
      number: "2,500,000+",
      label: "Registered Candidates",
      color: "text-purple-500"
    },
    {
      icon: Building,
      number: "500+",
      label: "Test Centers",
      color: "text-amber-500"
    },
    {
      icon: Calendar,
      number: "15+",
      label: "Years of Excellence",
      color: "text-emerald-500"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 via-secondary/20 to-primary/10">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Our Achievements</h2>
          <p className="text-xl text-muted-foreground">Building excellence through transparency and merit</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-8 text-center shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all duration-300 hover:-translate-y-2"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 mb-4">
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
              <div className="text-4xl font-bold text-foreground mb-2">{stat.number}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
