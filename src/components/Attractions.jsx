const AttractionCard = ({ image, title, description }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
      <img
        src={image}
        alt={title}
        className="h-48 w-full object-cover"
      />
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  )
}

const Attractions = () => {
  const attractions = [
    {
      image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600&h=400&fit=crop",
      title: "Bird Watching",
      description: "Discover over 500 species of birds in their natural habitat. Lake Baringo is a birder's paradise with rare and exotic species."
    },
    {
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop",
      title: "Boat Tours",
      description: "Explore the pristine waters of Lake Baringo on guided boat tours. See hippos, crocodiles, and stunning landscapes."
    },
    {
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop",
      title: "Fishing",
      description: "Experience traditional and sport fishing in the lake's abundant waters. Fresh tilapia and catfish await."
    },
    {
      image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=600&h=400&fit=crop",
      title: "Cultural Tours",
      description: "Immerse yourself in the rich culture of the Ilchamus and Tugen communities. Experience authentic traditions and hospitality."
    },
    {
      image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=400&fit=crop",
      title: "Nature Walks",
      description: "Trek through diverse landscapes and enjoy panoramic views of the Rift Valley and surrounding areas."
    },
    {
      image: "https://images.unsplash.com/photo-1495954484750-af469f2f9be5?w=600&h=400&fit=crop",
      title: "Sunset Views",
      description: "Witness breathtaking sunsets over Lake Baringo. Perfect for photography and romantic evenings."
    }
  ]

  return (
    <section id="attractions" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Things to Do</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {attractions.map((attraction, index) => (
            <AttractionCard
              key={index}
              image={attraction.image}
              title={attraction.title}
              description={attraction.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Attractions
