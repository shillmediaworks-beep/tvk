import React from 'react';
import BackButton from './BackButton';

function Header({ title }) {
  return (
    <header className="flex items-center p-4 bg-white shadow-md">
      <BackButton />
      <h1 className="text-xl font-bold ml-4">{title}</h1>
    </header>
  );
}

export default Header;