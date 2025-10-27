export default function About() {
  return (
    <div className="container-max px-6 py-20">
      <h1 className="text-3xl font-bold mb-6">About AppDost UI</h1>
      <p className="text-slate-700 max-w-2xl">
        This project is a UI recreation built to demonstrate front-end skills:
        React + Tailwind, responsive layouts, accessible components, and clean
        code structure. Use it as a starting point and customize styles,
        animations, and content.
      </p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-xl shadow">
          <h3 className="font-semibold mb-2">Mission</h3>
          <p className="text-sm text-slate-600">
            Deliver beautiful and performant digital products fast.
          </p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow">
          <h3 className="font-semibold mb-2">Vision</h3>
          <p className="text-sm text-slate-600">
            Empower teams with intuitive software and polished interfaces.
          </p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow">
          <h3 className="font-semibold mb-2">Values</h3>
          <p className="text-sm text-slate-600">
            Quality, speed, collaboration, and continuous improvement.
          </p>
        </div>
      </div>
    </div>
  );
}
