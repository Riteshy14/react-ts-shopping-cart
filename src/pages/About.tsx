export function About() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 px-6 py-12">
      <div className="max-w-3xl text-center">
        <h1 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
          About Our Store
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
          Welcome to <span className="font-semibold text-indigo-500">ShopEase</span> — 
          your one-stop destination for quality products at affordable prices. 
          We’re passionate about making online shopping simple, enjoyable, and trustworthy.
        </p>

        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
          From the latest tech gadgets to everyday essentials, we carefully curate 
          our collection to bring you only the best. Our mission is to provide 
          excellent value and a seamless shopping experience for everyone.
        </p>
      </div>
    </section>
  );
}
