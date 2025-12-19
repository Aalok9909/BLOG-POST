import React from 'react';
import './Header.css';

const Header = ({ onSearch }) => {
  const handleSearchChange = (e) => {
    onSearch(e.target.value);
  };

  return (
    <header className="header">
      <h1>My Blog</h1>
      <input
        type="text"
        placeholder="Search posts..."
        onChange={handleSearchChange}
        className="search-input"
      />
    </header>
  );
};

export default Header;