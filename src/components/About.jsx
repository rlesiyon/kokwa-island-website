const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Kokwa Island</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1502469779405-050c61f49746?w=800&h=600&fit=crop"
              alt="Scenic island view"
              className="h-96 w-full rounded-lg object-cover shadow-lg"
            />
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">A Hidden Gem in Lake Baringo</h3>
            <p className="text-gray-600 mb-4">
              Kokwa Island is a pristine paradise nestled in the heart of Lake Baringo, one of Kenya's most beautiful freshwater lakes. This island sanctuary offers a unique blend of natural beauty, rich wildlife, and authentic cultural experiences.
            </p>
            <p className="text-gray-600 mb-4">
              Located in the Rift Valley, Kokwa Island provides visitors with breathtaking views, diverse bird species, and the opportunity to experience traditional Kenyan hospitality in a serene and untouched environment.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">500+</div>
                <div className="text-gray-600">Bird Species</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">365</div>
                <div className="text-gray-600">Days of Sunshine</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
