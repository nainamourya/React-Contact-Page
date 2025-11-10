const Navigation = () => {
  return (
    <nav className="navigation flex items-center justify-between p-4 ">
      <div className="logo w-32 h-auto">
        <img src="/images/logo2.png" alt="Logo" />
      </div>
      <ul className="menu flex space-x-6 font-poppins text-lg">
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">About</a>
        </li>
        <li>
          <a href="#">Contact</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
