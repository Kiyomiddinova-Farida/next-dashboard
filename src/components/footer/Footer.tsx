import { memo } from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="flex items-center justify-center py-4">
        <p className="text-lg font-bold">Next</p>
      </div>
    </footer>
  );
};

export default memo(Footer);