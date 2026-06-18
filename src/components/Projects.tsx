export default function Projects() {
  return (
    <section id="projects" className="min-h-screen flex flex-col items-center justify-center p-8 sm:p-20 bg-gray-50 dark:bg-gray-900 text-foreground">
      <h2 className="text-3xl sm:text-5xl font-bold mb-12 text-center">Selected Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl w-full">
        {/* Project 1 */}
        <div className="flex flex-col group cursor-pointer">
          <div className="bg-gray-300 dark:bg-gray-800 h-64 rounded-t-xl flex items-center justify-center overflow-hidden">
             <span className="text-gray-500 dark:text-gray-400">Project Image 1</span>
          </div>
          <div className="p-6 bg-white dark:bg-black border border-t-0 border-gray-200 dark:border-gray-800 rounded-b-xl">
            <h3 className="text-xl font-bold mb-2">Project Alpha</h3>
            <p className="text-gray-600 dark:text-gray-400">E-commerce platform redesign</p>
          </div>
        </div>

        {/* Project 2 */}
        <div className="flex flex-col group cursor-pointer">
          <div className="bg-gray-300 dark:bg-gray-800 h-64 rounded-t-xl flex items-center justify-center overflow-hidden">
             <span className="text-gray-500 dark:text-gray-400">Project Image 2</span>
          </div>
          <div className="p-6 bg-white dark:bg-black border border-t-0 border-gray-200 dark:border-gray-800 rounded-b-xl">
            <h3 className="text-xl font-bold mb-2">Project Beta</h3>
            <p className="text-gray-600 dark:text-gray-400">SaaS dashboard application</p>
          </div>
        </div>
      </div>
    </section>
  );
}
