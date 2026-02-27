import React from 'react';

function Footer({countdown}) {
  return (
    <footer className="mt-6 text-xs text-gray-500 border-t border-gray-800 pt-4 text-center animate-pulse-subtle">
      Auto-refresh enabled (next in {countdown} seconds)
    </footer>
  );
}

export default Footer;