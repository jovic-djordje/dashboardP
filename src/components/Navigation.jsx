import "../StatusSection/status.style.css";

const Navigation = () => {
  return (
    <header className="header">
      <div className="header-holder">
        <div className="title-holder">
          <h1 className="title">Task Dashboard </h1>
          <p className="title-text">Total Tasks: 27</p>
        </div>
        <span className="line"></span>
        <div className="btn-holder">
          <p className="btn-text">Add Task</p>
          <input type="checkbox" id="check" />
          <label htmlFor="check" className="btn"></label>
        </div>
      </div>
    </header>
  );
};
export default Navigation;
