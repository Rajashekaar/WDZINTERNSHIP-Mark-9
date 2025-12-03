import React from "react";

function Footer() {
  return (
    <footer className="bg-warning text-white text-center py-3 mt-auto">
      <div className="container">
        <p className="mb-0 fw-semibold">
          © {new Date().getFullYear()} Orange Diagnostics. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
