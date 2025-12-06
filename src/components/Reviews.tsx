import { Star } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'sivamani',
    username: 'asdfgsdfghjgfxz',
    rating: 4,
    comment: '',
  },
  {
    id: 2,
    name: 'Deepika',
    rating: 5,
    comment: 'It is very Good Product',
  },
  {
    id: 3,
    name: 'Vipaan Rao',
    rating: 5,
    comment: 'Prompt Delivery',
    description: 'The seller was very helpful and guided me throughout my purchase.',
  },
  {
    id: 4,
    name: 'Krishna Verma',
    rating: 4.5,
    comment: 'Fast Response',
    description: 'I loved the support I received from the customer service team.',
  },
];

export default function Reviews() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h2 className="text-4xl font-bold mb-8">Reviews and Ratings</h2>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-3xl p-8 space-y-6">
              <div>
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-6xl font-bold text-gray-900">5.0</span>
                  <div className="flex mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-orange-600 text-orange-600" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600">Based on 1950 reviews</p>
              </div>

              <div className="space-y-3">
                {[5, 4, 3, 2, 1].map((star) => (
                  <div key={star} className="flex items-center gap-3">
                    <span className="text-sm font-medium w-8">{star}★</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-orange-600 rounded-full"
                        style={{ width: star === 5 ? '96%' : star === 4 ? '3%' : '0%' }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-12 text-right">
                      {star === 5 ? '1896' : star === 4 ? '53' : '0'}
                    </span>
                  </div>
                ))}
              </div>

              <button className="w-full bg-black hover:bg-gray-900 text-white py-4 rounded-xl font-medium transition">
                Write a Review
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-orange-700 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {review.name.charAt(0)}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-900">{review.name}</h4>
                        {review.username && (
                          <p className="text-sm text-gray-500">{review.username}</p>
                        )}
                      </div>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(review.rating)
                                ? 'fill-orange-600 text-orange-600'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {review.comment && (
                      <h5 className="font-semibold text-gray-900 mb-2">{review.comment}</h5>
                    )}

                    {review.description && (
                      <p className="text-gray-600 text-sm">{review.description}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            <div className="text-center pt-6">
              <button className="text-orange-600 hover:text-orange-700 font-medium">
                View all 1.9K reviews →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
