import React from "react";

function CustomerReviews() {
  const reviews = [
    {
      name: "Umer Fayyaz",
      review: "Great platform, very efficient and works really well on both phone and web. I think this is the most easiest way of booking appointments in Pakistan as it has made the whole process much more efficient.",
      rating: 5,
      imageUrl: "https://img.freepik.com/free-photo/portrait-happy-young-man_1150-3418.jpg", 
    },
    {
      name: "Aneeb Ryan",
      review: "A very helpful app for booking appointments and searching for the required doctors. Has made my life a lot easy. I would strongly recommend this to all.",
      rating: 5,
      imageUrl: "https://img.freepik.com/free-photo/portrait-young-man-with-glasses-smiling_1150-41676.jpg",
    },
    {
      name: "Zainab Tariq",
      review: "Literally the best website to book the appointments online for Doctors. The service is great, helpline guys are very cooperative and understanding. And I don't have to hassle through different hospitals anymore now.",
      rating: 5,
      imageUrl: "https://img.freepik.com/free-photo/portrait-young-woman-smiling_1150-46988.jpg",
    },
  ];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="p-6 w-full max-w-4xl">
        <h2 className="text-2xl font-semibold text-blue-800 mb-6 text-center">Our Customers love us</h2>
        <p className="text-lg text-gray-700 mb-8 text-center">Check out the reviews from our satisfied customers</p>
        <div className="flex space-x-6 overflow-x-auto">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg w-80 text-center">
              <div className="text-yellow-500 mb-4">
                {"★".repeat(review.rating)}{/* Dynamically showing stars */}
              </div>
              <p className="text-sm text-gray-600 mb-4">"{review.review}"</p>
              <div className="flex items-center justify-center">
                <img 
                  src={review.imageUrl} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full object-cover mr-2"
                />
                <p className="font-semibold text-blue-700">{review.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CustomerReviews;