function Profile() {
  return (
    <div className="space-y-8">

      <h1 className="text-4xl font-bold">
        My Profile
      </h1>

      <div className="bg-white rounded-3xl p-8 shadow-sm">

        <div className="flex items-center gap-6">

          <div className="h-24 w-24 rounded-full bg-indigo-600 text-white flex items-center justify-center text-4xl font-bold">
            K
          </div>

          <div>

            <h2 className="text-3xl font-bold">
              Kaushik
            </h2>

            <p className="text-gray-500">
              Frontend Developer
            </p>

            <p className="text-gray-500 mt-2">
              kaushik@gmail.com
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;