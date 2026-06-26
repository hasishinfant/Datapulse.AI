import React from "react";

export default React.memo(function Footer() {
  return (
    <footer className="border-t border-main py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 text-center text-sm text-muted">
        <p>&copy; 2026 DataPulse.AI. All rights reserved.</p>
      </div>
    </footer>
  );
});
