import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          调查问卷系统
        </Link>
        <div className="navbar-links">
          <Link 
            to="/" 
            className={`navbar-link ${isActive('/') ? 'active' : ''}`}
          >
            首页
          </Link>
          <Link 
            to="/surveys" 
            className={`navbar-link ${isActive('/surveys') ? 'active' : ''}`}
          >
            我的问卷
          </Link>
          <Link 
            to="/templates" 
            className={`navbar-link ${isActive('/templates') ? 'active' : ''}`}
          >
            模板库
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
