export default function Approach() {
  return (
    <section id="approach" className="min-h-screen flex flex-col items-center justify-center p-8 sm:p-20 bg-background text-foreground">
      <h2 className="text-3xl sm:text-5xl font-bold mb-12 text-center">Our Approach</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        <div className="flex flex-col items-center text-center p-6 border border-gray-200 dark:border-gray-800 rounded-xl">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
            <span className="text-xl font-bold text-blue-600 dark:text-blue-300">1</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Discovery</h3>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            We start by understanding your goals, audience, and challenges to form a solid foundation.
          </p>
        </div>
        <div className="flex flex-col items-center text-center p-6 border border-gray-200 dark:border-gray-800 rounded-xl">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
            <span className="text-xl font-bold text-blue-600 dark:text-blue-300">2</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Design</h3>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            We create intuitive and visually appealing designs that align with your brand identity.
          </p>
        </div>
        <div className="flex flex-col items-center text-center p-6 border border-gray-200 dark:border-gray-800 rounded-xl">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
            <span className="text-xl font-bold text-blue-600 dark:text-blue-300">3</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Development</h3>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            We build robust, scalable, and high-performance solutions using modern technologies.
          </p>
        </div>
      </div>
    </section>
  );
}
