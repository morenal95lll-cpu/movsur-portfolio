export default function About() {
  return (
    <section id="about" className="min-h-screen flex flex-col items-center justify-center p-8 sm:p-20 bg-gray-50 dark:bg-gray-900 text-foreground">
      <h2 className="text-3xl sm:text-5xl font-bold mb-8">About Us</h2>
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col justify-center">
          <p className="text-base sm:text-lg mb-4">
            We are a team of dedicated professionals committed to delivering high-quality solutions.
          </p>
          <p className="text-base sm:text-lg">
            Our mission is to create impactful and innovative products that solve real-world problems.
          </p>
        </div>
        <div className="bg-gray-200 dark:bg-gray-800 h-64 rounded-lg flex items-center justify-center">
          <span className="text-gray-500 dark:text-gray-400">Placeholder Image</span>
        </div>
      </div>
    </section>
  );
}
