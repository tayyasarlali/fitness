export default function FitnessPage() {
  return (
    <main className="p-8 mx-auto max-w-5xl font-sans space-y-20">

      {/* Hero */}
      <section className="text-center">
        <h1 className="text-5xl font-bold">FitLife Training</h1>
        <p className="text-gray-600">Your journey to fitness starts here.</p>
        <img
          src="https://images.unsplash.com/photo-1594737625785-c0f0497c7f97?w=900"
          alt="Fitness"
          className="mx-auto mt-6 rounded-xl shadow-lg"
        />
      </section>

      {/* Programs */}
      <section>
        <h2 className="mb-6 text-3xl font-semibold text-center">Our Programs</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="p-4 rounded-lg shadow">
            <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400" className="mb-2 rounded"/>
            <h3 className="font-semibold">Weight Training</h3>
          </div>
          <div className="p-4 rounded-lg shadow">
            <img src="https://images.unsplash.com/photo-1554284126-aa88f22d8b54?w=400" className="mb-2 rounded"/>
            <h3 className="font-semibold">Yoga</h3>
          </div>
          <div className="p-4 rounded-lg shadow">
            <img src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=400" className="mb-2 rounded"/>
            <h3 className="font-semibold">Cardio</h3>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section>
        <h2 className="mb-6 text-3xl font-semibold text-center">Join Us</h2>
        <form className="mx-auto max-w-md space-y-4">
          <input type="text" placeholder="Name" className="p-2 w-full border rounded"/>
          <input type="email" placeholder="Email" className="p-2 w-full border rounded"/>
          <button className="px-4 py-2 w-full text-white bg-indigo-600 rounded">Submit</button>
        </form>
      </section>
    </main>
  );
}
