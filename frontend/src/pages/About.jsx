import React from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Database, Filter, Brain, Target, Cpu } from 'lucide-react';

export default function About() {
  const steps = [
    { icon: Database, title: "1. Data Collection", desc: "We utilize automated web scrapers built with BeautifulSoup and Selenium to scrape real-time housing data from platforms like MagicBricks and 99acres." },
    { icon: Filter, title: "2. Data Cleaning", desc: "Using Pandas, we handle missing values, map categorical features (like amenities), and remove outliers using the 3-Standard Deviation rule for price per sqft." },
    { icon: Cpu, title: "3. Feature Engineering", desc: "We apply One-Hot Encoding for locations and a StandardScaler for continuous variables like Area and Bathrooms within a Scikit-Learn Pipeline." },
    { icon: Brain, title: "4. Multiple Linear Regression", desc: "The core model is a LinearRegression algorithm that calculates the optimal hyperplane mapping the features to the predicted price." },
    { icon: Target, title: "5. Evaluation", desc: "We evaluate the model using R² Score, Mean Absolute Error (MAE), and Root Mean Squared Error (RMSE) to ensure high confidence predictions." }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">How It Works</h1>
        <p className="text-xl text-slate-600">Discover the Machine Learning architecture powering EstateAI.</p>
      </div>

      <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
        {steps.map((step, idx) => (
          <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-primary text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
              <step.icon className="w-5 h-5" />
            </div>
            <Card className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
