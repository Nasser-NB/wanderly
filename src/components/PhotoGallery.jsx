function PhotoGallery({ destination }) {
  return (
    <section className="mx-auto mt-4 max-w-7xl px-5 lg:px-12">
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={destination.image}
          alt={destination.name}
          className="h-80 w-full object-cover transition duration-500 hover:scale-105 lg:h-128"
        />
        <div className="absolute bottom-6 left-6">
          <span className="rounded bg-white px-2 py-1 text-label-md">{destination.country}</span>
          <h2 className="mt-2 text-headline-md text-white">{destination.description}</h2>
        </div>
      </div>
    </section>
  );
}

export default PhotoGallery;
