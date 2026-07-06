export default function WeatherWear() {
  return (
    <div className="bg-background text-on-background antialiased min-h-screen flex flex-col font-display overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-sm transition-all duration-300 ease-in-out">
        <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-base max-w-7xl mx-auto">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <span className="text-headline-md font-headline-md font-bold tracking-tight text-primary">
              WeatherWear
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <a
              className="text-primary font-bold border-b-2 border-primary pb-1 text-label-md font-label-md hover:text-primary-container transition-colors"
              href="#"
            >
              Daily
            </a>
            <a
              className="text-secondary text-label-md font-label-md hover:text-primary-container transition-colors"
              href="#"
            >
              Lookbook
            </a>
            <a
              className="text-secondary text-label-md font-label-md hover:text-primary-container transition-colors"
              href="#"
            >
              Closet
            </a>
            <a
              className="text-secondary text-label-md font-label-md hover:text-primary-container transition-colors"
              href="#"
            >
              Profile
            </a>
          </nav>

          {/* Trailing Actions */}
          <div className="flex items-center gap-4">
            <button className="text-secondary hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-variant">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="text-secondary hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-variant hidden md:block">
              <span className="material-symbols-outlined">settings</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area: Split Hero Section */}
      <main className="flex-grow pt-[100px] pb-xl px-margin-mobile md:px-margin-desktop relative">
        {/* Ambient Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-surface-bright via-secondary-container/20 to-tertiary-container/10 -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-lg lg:gap-xl min-h-[calc(100vh-140px)] items-center">
          {/* Left Side: Copy & CTA */}
          <div className="flex flex-col justify-center space-y-md z-10 py-xl lg:py-0">
            <div className="stagger-fade-in delay-100 inline-flex items-center gap-2 bg-secondary-container/50 text-on-secondary-container px-4 py-2 rounded-full w-fit mb-4 border border-secondary-fixed/50 backdrop-blur-md">
              <span className="material-symbols-outlined text-sm">
                wb_sunny
              </span>
              <span className="text-label-sm font-label-sm uppercase tracking-wider">
                Perfect Weather Ahead
              </span>
            </div>

            <h1 className="text-headline-lg-mobile md:text-display font-headline-lg-mobile md:font-display text-on-background stagger-fade-in delay-200">
              Dress for today&rsquo;s weather,{" "}
              <span className="text-primary relative inline-block">
                styled for you
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-primary-container/30"
                  preserveAspectRatio="none"
                  viewBox="0 0 100 10"
                >
                  <path
                    d="M0 5 Q 50 10 100 5"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="4"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl stagger-fade-in delay-300 leading-relaxed">
              Get outfit suggestions from your own closet, tailored to the
              forecast and your style.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-sm stagger-fade-in delay-400">
              <button className="bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md px-8 py-4 rounded-full transition-all duration-300 shadow-[0_4px_14px_0_rgba(150,73,0,0.39)] hover:shadow-[0_6px_20px_rgba(150,73,0,0.23)] hover:-translate-y-1 active:translate-y-0">
                Get Started
              </button>
              <a
                className="inline-flex items-center gap-2 text-secondary hover:text-primary font-label-md text-label-md px-6 py-4 rounded-full transition-colors hover:bg-surface-variant"
                href="#"
              >
                See how it works
                <span className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </a>
            </div>

            {/* Trust / social proof */}
            <div className="flex items-center gap-3 pt-md opacity-80 stagger-fade-in delay-500">
              <div className="flex -space-x-3">
                {["Amara", "Diego", "Priya"].map((name) => (
                  <div
                    key={name}
                    className="w-8 h-8 rounded-full bg-surface-variant border-2 border-surface flex items-center justify-center overflow-hidden"
                  >
                    {/* Swap these for real avatar images */}
                    <div
                      className="w-full h-full bg-surface-variant"
                      aria-label={`${name} avatar`}
                    />
                  </div>
                ))}
              </div>
              <span className="text-label-sm font-label-sm text-on-surface-variant">
                Join 10k+ stylish planners
              </span>
            </div>
          </div>

          {/* Right Side: Mood Board Collage */}
          <div className="relative h-[500px] lg:h-[600px] w-full flex items-center justify-center pointer-events-none">
            {/* Center abstract atmospheric blur */}
            <div className="absolute inset-0 flex items-center justify-center z-0">
              <div className="w-64 h-64 bg-primary-container/20 rounded-full blur-3xl mix-blend-multiply" />
              <div className="w-64 h-64 bg-secondary-container/30 rounded-full blur-3xl mix-blend-multiply -ml-20 mt-20" />
            </div>

            {/* Tile 1: Top Left */}
            <div className="absolute top-10 left-0 lg:-left-10 w-40 md:w-48 lg:w-56 aspect-[3/4] rounded-2xl overflow-hidden shadow-[0px_20px_40px_rgba(0,0,0,0.08)] glass-panel p-2 animate-float-1 z-20">
              <div className="w-full h-full rounded-xl overflow-hidden relative">
                <img
                  alt="Outfit moodboard"
                  className="w-full h-full object-cover"
                  src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white">
                  <span className="material-symbols-outlined text-sm">
                    device_thermostat
                  </span>
                  <span className="text-label-sm font-label-sm">68°</span>
                </div>
              </div>
            </div>

            {/* Tile 2: Top Right (Larger) */}
            <div className="absolute top-0 right-0 lg:right-10 w-48 md:w-56 lg:w-64 aspect-square rounded-[32px] overflow-hidden shadow-[0px_20px_40px_rgba(0,0,0,0.12)] bg-surface border-4 border-white animate-float-2 z-10">
              <img
                alt="Outfit moodboard"
                className="w-full h-full object-cover"
                src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"
              />
            </div>

            {/* Tile 3: Bottom Center (Hero Tile) */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-56 md:w-64 lg:w-72 aspect-[4/5] rounded-[24px] overflow-hidden shadow-[0px_30px_60px_rgba(0,0,0,0.15)] glass-panel p-2 animate-float-3 z-30">
              <div className="w-full h-full rounded-[16px] overflow-hidden relative">
                <img
                  alt="Outfit moodboard"
                  className="w-full h-full object-cover"
                  src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md rounded-xl p-3 flex items-center justify-between shadow-sm border border-white/50">
                  <div>
                    <div className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-wider">
                      Today&rsquo;s Pick
                    </div>
                    <div className="text-label-md font-label-md font-bold text-on-surface">
                      Urban Layering
                    </div>
                  </div>
                  <button className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm">
                      checkroom
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Tile 4: Bottom Right (Small accent) */}
            <div className="absolute bottom-20 right-5 lg:-right-5 w-32 md:w-40 aspect-[4/3] rounded-xl overflow-hidden shadow-[0px_10px_30px_rgba(0,0,0,0.06)] bg-surface animate-float-4 z-20">
              <img
                alt="Outfit moodboard"
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"
              />
            </div>
          </div>
        </div>
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 rounded-t-xl shadow-[0px_-10px_30px_rgba(0,0,0,0.04)] bg-surface-container-lowest">
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 max-w-md w-full flex justify-around items-center p-sm mb-base rounded-full bg-surface-container-lowest shadow-lg">
          <a
            className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-6 py-2 scale-95 active:scale-90 transition-transform"
            href="#"
          >
            <span className="material-symbols-outlined mb-1">wb_sunny</span>
            <span className="text-label-sm font-label-sm">Daily</span>
          </a>
          <a
            className="flex flex-col items-center justify-center text-secondary px-6 py-2 hover:bg-surface-container-high transition-all scale-95 active:scale-90"
            href="#"
          >
            <span className="material-symbols-outlined mb-1">auto_awesome</span>
            <span className="text-label-sm font-label-sm">Lookbook</span>
          </a>
          <a
            className="flex flex-col items-center justify-center text-secondary px-6 py-2 hover:bg-surface-container-high transition-all scale-95 active:scale-90"
            href="#"
          >
            <span className="material-symbols-outlined mb-1">checkroom</span>
            <span className="text-label-sm font-label-sm">Closet</span>
          </a>
          <a
            className="flex flex-col items-center justify-center text-secondary px-6 py-2 hover:bg-surface-container-high transition-all scale-95 active:scale-90"
            href="#"
          >
            <span className="material-symbols-outlined mb-1">person</span>
            <span className="text-label-sm font-label-sm">Profile</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
