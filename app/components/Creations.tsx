import CreationItem from "./creation-item";

const Creations = () => {
  return (
    <section id="creations">
      {/* main container */}
      <div className="max-w-6xl mx-auto py-10 mb-40">
        {/* header */}
        <div className="flex justify-center md:justify-between">
          <h3 className="text-2xl text-white uppercase">Our creations</h3>
          <button className="hidden uppercase px-8 py-2 border border-white md:block hover:bg-white hover:text-black hover:border-black duration-150">
            See all
          </button>
        </div>

        {/* creations */}

        {/* creations container */}
        <div className="flex flex-col w-full justify-between space-y-4 px-8 mt-10 md:flex-row md:space-y-0 md:space-x-4 md:px-0">
          <CreationItem
            dektopSrc="/images/desktop/image-deep-earth.jpg"
            mobileSrc="/images/mobile/image-deep-earth.jpg"
            title="Deep Earth"
          />
          <CreationItem
            dektopSrc="/images/desktop/image-night-arcade.jpg"
            mobileSrc="/images/mobile/image-night-arcade.jpg"
            title="Night Arcade"
          />
          <CreationItem
            dektopSrc="/images/desktop/image-soccer-team.jpg"
            mobileSrc="/images/mobile/image-soccer-team.jpg"
            title="VR soccer"
          />
          <CreationItem
            dektopSrc="/images/desktop/image-grid.jpg"
            mobileSrc="/images/mobile/image-grid.jpg"
            title="The grid"
          />
        </div>

        <div className="flex flex-col w-full justify-between space-y-4 mt-4 px-8 md:flex-row md:space-y-0 md:space-x-4 md:px-0">
          <CreationItem
            dektopSrc="/images/desktop/image-from-above.jpg"
            mobileSrc="/images/mobile/image-from-above.jpg"
            title="From above"
          />
          <CreationItem
            dektopSrc="/images/desktop/image-curiosity.jpg"
            mobileSrc="/images/mobile/image-curiosity.jpg"
            title="VR curiosity"
          />
          <CreationItem
            dektopSrc="/images/desktop/image-pocket-borealis.jpg"
            mobileSrc="/images/mobile/image-pocket-borealis.jpg"
            title="pocket borealis"
          />
          <CreationItem
            dektopSrc="/images/desktop/image-fisheye.jpg"
            mobileSrc="/images/mobile/image-fisheye.jpg"
            title="The fisheye"
          />
        </div>

        {/* button container */}
        <div className="mt-10 px-8 md:hidden">
          <button
            className="mx-auto rounded border w-full border-white px-5 py-2 uppercase
          hover:bg-white hover:text-black duration-150"
          >
            See all
          </button>
        </div>
      </div>
    </section>
  );
};

export default Creations;
