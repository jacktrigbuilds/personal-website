export default function Resume() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Resume
        </h1>

        <div className="space-y-8">
          {/* Experience Section */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Professional Experience
            </h2>
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                [Your Job Title]
              </h3>
              <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                [Company Name] • [Location] • [Dates]
              </p>
              <ul className="text-gray-600 dark:text-gray-300 space-y-1">
                <li>• [Achievement/Responsibility 1]</li>
                <li>• [Achievement/Responsibility 2]</li>
                <li>• [Achievement/Responsibility 3]</li>
              </ul>
            </div>
          </div>

          {/* Education Section */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Education
            </h2>
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                [Degree/Program]
              </h3>
              <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                [University Name] • [Location] • [Graduation Year]
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                [Relevant coursework, honors, or achievements]
              </p>
            </div>
          </div>

          {/* Skills Section */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Technical Skills
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                  Programming Languages
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  JavaScript, TypeScript, Python, Java
                </p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                  Frameworks & Tools
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  React, Next.js, Node.js, Git
                </p>
              </div>
            </div>
          </div>

          {/* Download Button */}
          <div className="text-center pt-6">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors">
              Download Full Resume (PDF)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}