const Features = () => {
  return (
    <section id="features">
      {/* section container */}
      <div className="relative flex flex-col max-w-6xl mx-auto my-32 p-10 md:px-0 md:flex-row">
        <img src="images/desktop/image-interactive.jpg" alt="VR image" />

        {/* text container */}
        <div className="mx-auto mt-10 max-w-xl top-1/2 right-20 md:bg-black md:absolute md:mt-0 md:p-10">
          <h3 className="text-center text-white text-4xl uppercase">
            The leader in interactive VR
          </h3>

          <p className="text-white texl-lg text-center md:text-left mt-6">
            Founded in 2011, LoopStudios has been producing world-class virtual
            reality projects for some of the best companies around the globe.
            Our award-winning creations have transformed businesess through
            digital experiences that bind to their brand.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;
