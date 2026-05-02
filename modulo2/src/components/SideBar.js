import React from 'react';
import { NavLink } from 'react-router-dom';
import { getMenus } from '../menu';

const SideBar = () => {
  const menus = getMenus();

  return (
    <nav style={{ width: 200, padding: '16px' }}>
      {menus.map((item) => (
        <NavLink
          key={item.id}
          to={item.to}
          exact={item.exact}
          style={{ display: 'block', padding: '8px 12px', textDecoration: 'none', color: '#333' }}
          activeStyle={{ fontWeight: 'bold', color: '#1A7A5E' }}
        >
          {item.name}
        </NavLink>
      ))}
    </nav>
  );
};

export default SideBar;
