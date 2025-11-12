type CreationItemProps = {
  dektopSrc: string;
  mobileSrc: string;
  title: string;
};

const CreationItem = ({ dektopSrc, mobileSrc, title }: CreationItemProps) => {
  return (
    <div className="group relative overflow-hidden md:w-1/4 ">
      {/* desktop image */}
      <img
        className="w-full hidden transition duration-200 group-hover:scale-110 md:block"
        src={dektopSrc}
        alt="creation image"
      />

      {/* mobile image */}
      <img className="w-full md:hidden" src={mobileSrc} alt="creation image" />

      {/* gradient background */}
      <div
        className="absolute top-0 bottom-0 left-0 right-0 bg-linear-to-b from-transparent to-gray-900
      group-hover:from-gray-50 group-hover:to-white group-hover:opacity-70"
      />
      {/* text */}
      <h3
        className="absolute bottom-4 uppercase px-4 text-white text-2xl md:bottom-8
       group-hover:scale-110 group-hover:text-black duration-200"
      >
        {title}
      </h3>
    </div>
  );
};

export default CreationItem;
