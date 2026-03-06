import React from "react";

function BlogPage() {
  const posts = [
    {
      title: "Fatigue Meaning in Urdu | مطلب، علامات اور وجوہات",
      imageUrl: "https://img.freepik.com/free-photo/young-man-feeling-tired-workplace_1150-14271.jpg",
      excerpt:
        "Many people search fatigue meaning in Urdu when they feel constant tiredness that does not improve with rest. Fatigue is...",
      author: "Sameed Chaudhary",
      date: "March 2, 2026",
      link: "/healthhub/fatigue-meaning-in-urdu",
    },
    {
      title: "BPM Stands For: Meaning, Normal Heart Rate Range, and Why It Matters",
      imageUrl: "https://img.freepik.com/free-photo/heart-health_1150-30644.jpg",
      excerpt:
        "You may have seen the term BPM while checking your pulse or reading a health report. But many people still...",
      author: "Sameed Chaudhary",
      date: "March 2, 2026",
      link: "/healthhub/bpm-heart-rate-range",
    },
    {
      title: "Best Foods to Break Your Fast With: 7 Iftar Foods Your Body Needs",
      imageUrl: "https://img.freepik.com/free-photo/iftar-foods_1150-30779.jpg",
      excerpt:
        "Have you ever sat at the dastarkhwan right before Maghrib, staring at pakoras and samosas, and wondered why you feel...",
      author: "Sameed Chaudhary",
      date: "February 25, 2026",
      link: "/healthhub/best-iftar-foods",
    },
    {
      title: "5 Fruit Chaat Recipes Every Iftar Table Needs",
      imageUrl: "https://img.freepik.com/free-photo/fruit-chaat_1150-10722.jpg",
      excerpt:
        "This Ramadan, serve these delicious fruit chaat recipes for your Iftar table. Perfect for keeping the body refreshed and energetic.",
      author: "Sameed Chaudhary",
      date: "February 25, 2026",
      link: "/healthhub/fruit-chaat-recipes",
    },
    {
      title: "Best Sehari Drinks to Stay Hydrated",
      imageUrl: "https://img.freepik.com/free-photo/sehri-drinks_1150-31739.jpg",
      excerpt:
        "Stay hydrated this Ramadan with these healthy and refreshing drinks that will keep you energized throughout the day.",
      author: "Sameed Chaudhary",
      date: "February 25, 2026",
      link: "/healthhub/sehari-drinks",
    },
    {
      title: "No More Bloating After Iftar: Simple Fixes Every Pakistani Needs This Ramadan",
      imageUrl: "https://img.freepik.com/free-photo/ramadan-bloating_1150-41735.jpg",
      excerpt:
        "Suffering from bloating after iftar? Here are some tips to fix your digestive issues during Ramadan.",
      author: "Sameed Chaudhary",
      date: "February 25, 2026",
      link: "/healthhub/no-more-bloating",
    },
    {
      title: "Why Dates Are the Ultimate Ramadan Superfood",
      imageUrl: "https://img.freepik.com/free-photo/dates-ramadan-superfood_1150-48016.jpg",
      excerpt:
        "Dates are an essential part of every Ramadan table. Here’s why this humble fruit is packed with energy and health benefits.",
      author: "Sameed Chaudhary",
      date: "February 22, 2026",
      link: "/healthhub/why-dates-superfood",
    },
    {
      title: "Eggs at Sehari: Benefits and Recipes for a Healthy Ramadan",
      imageUrl: "https://img.freepik.com/free-photo/eggs-sehari-health-benefits_1150-41724.jpg",
      excerpt:
        "Eggs are a great choice for Sehari. Here's why they are the perfect addition to your diet this Ramadan.",
      author: "Sameed Chaudhary",
      date: "February 20, 2026",
      link: "/healthhub/eggs-sehari-benefits",
    },
    {
      title: "Best Foods to Boost Your Immune System During Ramadan",
      imageUrl: "https://img.freepik.com/free-photo/immune-boosting-foods_1150-30092.jpg",
      excerpt:
        "Boost your immune system this Ramadan with these nutrient-rich foods that help you stay healthy and energized.",
      author: "Sameed Chaudhary",
      date: "February 20, 2026",
      link: "/healthhub/immune-boosting-foods",
    },
  ];

  return (
    <div className="py-10 px-4 bg-gray-100">
      <h2 className="text-3xl font-semibold text-blue-800 mb-6 text-center">Latest Blog Posts</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {posts.map((post, index) => (
          <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <img
              src={post.imageUrl}
              alt={post.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">
                <a href={post.link}>{post.title}</a>
              </h3>
              <p className="text-sm text-gray-600 mb-4">{post.excerpt}</p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>By {post.author}</span>
                <span>{post.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BlogPage;