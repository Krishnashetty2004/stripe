export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          Welcome to Stripe Kit Example
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          A complete SaaS application with Stripe payments built-in.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <a
            href="/pricing"
            className="rounded-md bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
          >
            View Pricing
          </a>
          <a href="/account" className="text-sm font-semibold leading-6 text-gray-900">
            Manage Account <span aria-hidden="true">-&gt;</span>
          </a>
        </div>
      </div>
    </div>
  )
}
