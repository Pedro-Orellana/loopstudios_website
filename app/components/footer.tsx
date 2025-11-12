const Footer = () => {
  return (
    <section id="footer" className="bg-gray-800">
      {/* main footer container */}
      <div className="max-w-6xl mx-auto py-10">
        {/* container for content */}
        <div className="flex flex-col space-y-8 items-center md:flex-row md:space-y-0 md:justify-between">
          {/* container for logo and menu */}
          <div className="flex flex-col ml-3 space-y-4">
            <img
              src="/images/logo.svg"
              className="w-44"
              alt="loopstudios logo"
            />

            {/* container for menu */}
            <div className="flex flex-col items-center space-y-8 mt-4 mx-auto md:flex-row md:space-y-0 md:space-x-10 md:mt-0">
              {/* item 1 */}
              <div className="h-8 group">
                <a href="#">About</a>
                <div className="mx-2 group-hover:border-b border-white" />
              </div>

              {/* item 2 */}
              <div className="h-8 group">
                <a href="#">Careers</a>
                <div className="mx-2 group-hover:border-b border-white" />
              </div>

              {/* item 3 */}
              <div className="h-8 group">
                <a href="#">Products</a>
                <div className="mx-2 group-hover:border-b border-white" />
              </div>

              {/* item 4 */}
              <div className="h-8 group">
                <a href="#">Events</a>
                <div className="mx-2 group-hover:border-b border-white" />
              </div>

              {/* item 5 */}
              <div className="h-8 group">
                <a href="#">Support</a>
                <div className="mx-2 group-hover:border-b border-white" />
              </div>
            </div>
          </div>

          {/* container for social and copyright */}
          <div className="flex flex-col items-center md:items-start">
            {/* container for social */}
            <div className="flex space-x-4">
              {/* facebook */}
              <div className="h-8 group">
                <a href="#">
                  <img
                    src="/images/icon-facebook.svg"
                    alt="facebook logo"
                    className="h-6"
                  />
                </a>
              </div>

              {/* instagram */}
              <div className="h-8 group">
                <a href="#">
                  <img
                    src="/images/icon-instagram.svg"
                    alt="facebook logo"
                    className="h-6"
                  />
                </a>
              </div>

              {/* twitter */}
              <div className="h-8 group">
                <a href="#">
                  <img
                    src="/images/icon-twitter.svg"
                    alt="facebook logo"
                    className="h-6"
                  />
                </a>
              </div>

              {/* pinterest */}
              <div className="h-8 group">
                <a href="#">
                  <img
                    src="/images/icon-pinterest.svg"
                    alt="facebook logo"
                    className="h-6"
                  />
                </a>
              </div>
            </div>

            {/* container for copyright */}
            <div className="font-thin text-sm mt-2">
              &copy; 2022 Loopstudios. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
