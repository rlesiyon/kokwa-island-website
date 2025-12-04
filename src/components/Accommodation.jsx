const AccommodationCard = ({ image, title, description, amenities }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
      <img
        src={image}
        alt={title}
        className="h-64 w-full object-cover"
      />
      <div className="p-6">
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <ul className="text-gray-600 mb-4 space-y-2">
          {amenities.map((amenity, index) => (
            <li key={index} className="flex items-center">
              <span className="text-blue-600 mr-2">✓</span> {amenity}
            </li>
          ))}
        </ul>
        <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition duration-300">
          Book Now
        </button>
      </div>
    </div>
  )
}

const Accommodation = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  const accommodations = [
    {
      image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&h=500&fit=crop",
      title: "Kokwa Eco-Lodge",
      description: "Experience comfort in our eco-friendly bandas with stunning lake views. Each accommodation features modern amenities while respecting the natural environment.",
      amenities: ["Lake view rooms", "Traditional cuisine", "Guided tours included", "Free Wi-Fi"]
    },
    {
      image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=500&fit=crop",
      title: "Camping Experience",
      description: "For the adventurous, we offer camping facilities with all necessary amenities. Sleep under the stars and wake up to the sounds of nature.",
      amenities: ["Camping equipment available", "Campfire facilities", "Shared amenities", "Budget-friendly"]
    }
  ]

  return (
    <section id="accommodation" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Where to Stay</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {accommodations.map((accommodation, index) => (
            <AccommodationCard
              key={index}
              image={accommodation.image}
              title={accommodation.title}
              description={accommodation.description}
              amenities={accommodation.amenities}
            />
          ))}
        </div>

        <div className="mt-12 bg-blue-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">Package Deals Available</h3>
          <p className="text-gray-600 mb-6">
            Book your stay for 3 nights or more and enjoy exclusive discounts on accommodation and activities. Contact us for custom packages tailored to your needs.
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 transition duration-300"
          >
            Get a Quote
          </button>
        </div>
      </div>
    </section>
  )
}

export default Accommodation
