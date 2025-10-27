import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="container-max px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
              AD
            </div>
            <div>
              <div className="font-semibold">AppDost</div>
              <div className="text-sm text-slate-600">
                Complete IT Solutions
              </div>
            </div>
          </div>
          <p className="text-sm text-slate-600">
            Built with care. Improve the UX, add analytics, or ship the product
            fast.
          </p>
        </div>
        <div>
          <div className="font-semibold mb-2">Navigation</div>
          <div className="flex flex-col gap-1 text-sm">
            <Link to="/">Home</Link>
            <Link to="/services">Services</Link>
            <Link to="/portfolio">Portfolio</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <div className="font-semibold mb-2">Contact</div>
          <div className="text-sm text-slate-600">hr@appdost.in</div>
          <div className="mt-4 text-sm">
            © {new Date().getFullYear()} AppDost UI — recreated
          </div>
        </div>
      </div>
    </footer>
  );
}
