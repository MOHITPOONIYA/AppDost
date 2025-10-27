import React from "react";
import ServiceCard from "../components/ServiceCard";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-br from-white to-slate-50">
        <div className="container-max px-6 py-20 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Crafting beautiful web and mobile experiences
            </h1>
            <p className="mt-6 text-slate-700 max-w-lg">
              We build scalable products and delightful UIs — React apps, mobile
              apps, and custom systems. Fast development, clear design.
            </p>
            <div className="mt-8 flex gap-4">
              <Link
                to="/contact"
                className="px-5 py-3 rounded-md bg-primary text-white"
              >
                Work with us
              </Link>
              <Link to="/portfolio" className="px-5 py-3 rounded-md border">
                View portfolio
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-md">
              <div className="text-sm text-slate-600">Trusted by</div>
              <div className="text-sm text-slate-600">Startups</div>
              <div className="text-sm text-slate-600">Enterprises</div>
              <div className="text-sm text-slate-600">Agencies</div>
            </div>
          </div>
          <div className="flex-1">
            <div className="p-6 rounded-2xl bg-white shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=abc"
                alt="dashboard"
                className="rounded-lg w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container-max px-6 py-16">
        <h2 className="text-2xl font-semibold mb-6">Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ServiceCard
            icon={
              <svg
                className="w-6 h-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 7h18M3 12h18M3 17h18"
                />
              </svg>
            }
            title="Web Development"
          >
            React, Next.js, SPA, PWA, performance-first web apps.
          </ServiceCard>

          <ServiceCard
            icon={
              <svg
                className="w-6 h-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 4v16m8-8H4"
                />
              </svg>
            }
            title="Mobile Apps"
          >
            Cross-platform mobile using React Native and Flutter-friendly UI
            design.
          </ServiceCard>

          <ServiceCard
            icon={
              <svg
                className="w-6 h-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 17v-6a2 2 0 00-2-2H5"
                />
              </svg>
            }
            title="UI/UX"
          >
            Design systems, prototypes and accessible interfaces aligned to
            product goals.
          </ServiceCard>
        </div>
      </section>
      <section className="bg-white border-t py-12">
        <div className="container-max px-6">
          <h2 className="text-2xl font-semibold mb-6">Portfolio highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="rounded-lg overflow-hidden bg-slate-50">
              <img
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=def"
                alt="project"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold">E-commerce dashboard</h3>
                <p className="text-sm text-slate-600">
                  Admin dashboard with analytics and role-based access.
                </p>
              </div>
            </article>

            <article className="rounded-lg overflow-hidden bg-slate-50">
              <img
                src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=ghi"
                alt="project"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold">Mobile booking app</h3>
                <p className="text-sm text-slate-600">
                  Fast booking flow with offline support and push notifications.
                </p>
              </div>
            </article>
            <article className="rounded-lg overflow-hidden bg-slate-50">
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=jkl"
                alt="project"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold">Marketing website</h3>
                <p className="text-sm text-slate-600">
                  SEO-first static site with rich micro-interactions.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
