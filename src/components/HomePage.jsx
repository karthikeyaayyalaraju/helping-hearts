import React, { useState, useEffect } from "react";


import {
  Heart,
  Users,
  Home,
  Beef,
  Check,
  ArrowRight,
} from "lucide-react";


const HomePage = ({ setCurrentPage }) => {
  const [counts, setCounts] = useState({
    families: 0,
    homes: 0,
    children: 0,
    cows: 0,
  });

  useEffect(() => {
    const targets = { families: 500, homes: 50, children: 300, cows: 100 };
    const duration = 2000;
    const steps = 50;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setCounts({
        families: Math.floor((targets.families * step) / steps),
        homes: Math.floor((targets.homes * step) / steps),
        children: Math.floor((targets.children * step) / steps),
        cows: Math.floor((targets.cows * step) / steps),
      });
      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const causes = [
    {
      icon: Users,
      title: "Supporting Families",
      description:
        "Providing essential supplies, food, and support to underprivileged families in need.",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: Home,
      title: "Old Age Homes",
      description:
        "Caring for our elders with dignity, love, and the comfort they deserve.",
      color: "from-purple-400 to-purple-600",
    },
    {
      icon: Heart,
      title: "Orphanages",
      description:
        "Giving hope and a brighter future to children who need it most.",
      color: "from-pink-400 to-pink-600",
    },
    {
      icon: Beef,
      title: "Gomatha Seva",
      description:
        "Daily feeding and care for cows with fresh vegetables and grass.",
      color: "from-green-400 to-green-600",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-rose-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-400 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Every Small Act of
            <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              {" "}
              Kindness{" "}
            </span>
            Creates Ripples of Hope
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
            Join us in transforming lives through compassion. Together, we can
            make a difference for those who need it most.
          </p>
          <button
            onClick={() => setCurrentPage("donate")}
            className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105 inline-flex items-center gap-2"
          >
            Make a Difference Today
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              About Our Mission
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-pink-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Helping Hearts Foundation is dedicated to serving humanity with
              love and compassion. We believe that every person deserves
              dignity, care, and hope for a better tomorrow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                Founded with a vision to create lasting change, we work
                tirelessly to support underprivileged families, elderly citizens
                in need of care, orphaned children seeking love, and sacred
                animals through our Gomatha Seva program.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our registered trust operates with complete transparency and
                accountability. Every contribution you make directly impacts
                lives, bringing smiles, comfort, and hope to those who need it
                most.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-rose-50 px-4 py-2 rounded-full">
                  <Check className="w-5 h-5 text-rose-600" />
                  <span className="text-gray-700 font-medium">
                    100% Transparent
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-rose-50 px-4 py-2 rounded-full">
                  <Check className="w-5 h-5 text-rose-600" />
                  <span className="text-gray-700 font-medium">
                    Registered Trust
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-rose-50 px-4 py-2 rounded-full">
                  <Check className="w-5 h-5 text-rose-600" />
                  <span className="text-gray-700 font-medium">
                    Community Driven
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="h-48 bg-gradient-to-br from-rose-200 to-pink-200 rounded-2xl flex items-center justify-center">
                <Heart className="w-20 h-20 text-rose-600 fill-rose-600" />
              </div>
              <div className="h-48 bg-gradient-to-br from-blue-200 to-purple-200 rounded-2xl flex items-center justify-center">
                <Users className="w-20 h-20 text-blue-600" />
              </div>
              <div className="h-48 bg-gradient-to-br from-purple-200 to-pink-200 rounded-2xl flex items-center justify-center">
                <Home className="w-20 h-20 text-purple-600" />
              </div>
              <div className="h-48 bg-gradient-to-br from-green-200 to-teal-200 rounded-2xl flex items-center justify-center">
                <Beef className="w-20 h-20 text-green-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-rose-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Focus Areas
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-pink-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We channel our efforts into four key areas where we can make the
              most meaningful impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {causes.map((cause, index) => {
              const Icon = cause.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 group"
                >
                  <div
                    className={`w-20 h-20 bg-gradient-to-br ${cause.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {cause.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {cause.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-rose-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our Impact in Numbers
          </h2>
          <p className="text-xl opacity-90 mb-12">
            Every number represents a life touched, a smile restored.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-5xl font-bold mb-2">{counts.families}+</div>
              <div className="text-lg opacity-90">Families Supported</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">{counts.homes}+</div>
              <div className="text-lg opacity-90">Old Age Homes</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">{counts.children}+</div>
              <div className="text-lg opacity-90">Children Helped</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">{counts.cows}+</div>
              <div className="text-lg opacity-90">Cows Fed Daily</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-50 via-rose-50 to-pink-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Your Contribution Can Change Lives
          </h2>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            No donation is too small. Every rupee you contribute brings us one
            step closer to a world where everyone has access to basic
            necessities, care, and dignity.
          </p>
          <button
            onClick={() => setCurrentPage("donate")}
            className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105 inline-flex items-center gap-2"
          >
            Donate Now
            <Heart className="w-5 h-5 fill-white" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
