
import React from 'react';
import { Star, StarHalf } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

interface ReviewSectionProps {
  reviews: Review[];
  rating: number;
  reviewsCount: number;
}

const ReviewSection: React.FC<ReviewSectionProps> = ({ reviews, rating, reviewsCount }) => {
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    // Add full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={`full-${i}`} className="h-4 w-4 fill-yellow-400 text-yellow-400" />);
    }
    
    // Add half star if needed
    if (hasHalfStar) {
      stars.push(<StarHalf key="half" className="h-4 w-4 fill-yellow-400 text-yellow-400" />);
    }
    
    // Fill remaining stars (empty)
    const remainingStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />);
    }
    
    return stars;
  };

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold mb-6">Opiniones de viajeros</h2>
      
      <div className="flex items-center mb-6">
        <div className="flex items-center">
          {renderStars(rating)}
        </div>
        <span className="ml-2 font-semibold">{rating.toFixed(1)}</span>
        <span className="ml-1 text-gray-600">({reviewsCount} opiniones)</span>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        {reviews.map((review) => (
          <Card key={review.id} className="mb-4">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold">{review.author}</h3>
                <span className="text-gray-500 text-sm">{review.date}</span>
              </div>
              
              <div className="flex items-center my-2">
                {renderStars(review.rating)}
              </div>
              
              <Separator className="my-2" />
              
              <p className="text-gray-700 mt-2">{review.comment}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default ReviewSection;
