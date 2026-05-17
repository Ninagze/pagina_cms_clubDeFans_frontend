function HomePage() {
  return (
    <div>
      <h2 className="text-4xl font-bold mb-6">
        Welcome to FanClub CMS
      </h2>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-gray-900 p-6 rounded-xl">
          Trending Artists
        </div>

        <div className="bg-gray-900 p-6 rounded-xl">
          Latest Posts
        </div>

        <div className="bg-gray-900 p-6 rounded-xl">
          Community Activity
        </div>
      </div>
    </div>
  );
}

export default HomePage;