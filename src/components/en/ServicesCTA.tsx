
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar, CreditCard, Users, Clock } from "lucide-react";

const ServicesCTA: React.FC = () => {
  return <div className="text-center max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Ready to Experience Switzerland in a Unique Way?</h2>
      <p className="mb-6 text-lg">
        Contact us and start planning your personalized experience in Switzerland. Our team of local experts will be delighted to help you create unforgettable memories.
      </p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <div className="flex flex-col items-center">
          <div className="bg-white/20 rounded-full p-3 mb-3">
            <Calendar className="h-6 w-6" />
          </div>
          <h3 className="font-medium">Availability</h3>
          <p className="text-sm opacity-90">Tours all year round</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-white/20 rounded-full p-3 mb-3">
            <Users className="h-6 w-6" />
          </div>
          <h3 className="font-medium">Small Groups</h3>
          <p className="text-sm opacity-90">Maximum 8 people</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-white/20 rounded-full p-3 mb-3">
            <Clock className="h-6 w-6" />
          </div>
          <h3 className="font-medium">Flexible Duration</h3>
          <p className="text-sm opacity-90">From 4h to several days</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-white/20 rounded-full p-3 mb-3">
            <CreditCard className="h-6 w-6" />
          </div>
          <h3 className="font-medium">Secure Payment</h3>
          <p className="text-sm opacity-90">No hidden fees</p>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
        <Button className="bg-white text-red-600 hover:bg-gray-100 text-lg py-6">
          <Link to="/en/contact" className="w-full">Contact Us Now</Link>
        </Button>
        <Button variant="outline" className="border-white text-lg py-6 bg-slate-50 text-zinc-950">
          <Link to="/en/tours" className="w-full">See All Tours</Link>
        </Button>
      </div>
      
      <p className="mt-4 text-sm opacity-80">
        All our tours include taxes and can be personalized according to your preferences
      </p>
    </div>;
};

export default ServicesCTA;
