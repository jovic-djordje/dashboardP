import "./status.style.css";
import { RiProgress2Line } from "react-icons/ri";
import { LuListTodo } from "react-icons/lu";
import { IoMdDoneAll } from "react-icons/io";
import { MdOutlineBlock } from "react-icons/md";
import { TiArrowSortedUp } from "react-icons/ti";
import { TiArrowSortedDown } from "react-icons/ti";
const Status = () => {
  const dashboardData = [
    {
      id: 1,
      platformClass: "todo-cart",
      borderClass: "todo-border",
      icon: <LuListTodo className="icon" />,
      username: "To do",
      followers: "12", // number of tasks
      label: "tasks",
      trendIcon: <TiArrowSortedUp />,
      trendClass: "up",
      trendText: "+3 new",
    },
    {
      id: 2,
      platformClass: "progress-cart",
      borderClass: "progress-border",
      icon: <RiProgress2Line className="icon" />,
      username: "In progress",
      followers: "5",
      label: "tasks",
      trendIcon: <TiArrowSortedUp />,

      trendClass: "up",
      trendText: "+1 today",
    },
    {
      id: 3,
      platformClass: "completed-cart",
      borderClass: "completed-border",
      icon: <IoMdDoneAll className="icon" />,
      username: "Completed",
      followers: "28",
      label: "tasks",
      trendIcon: <TiArrowSortedUp />,
      trendClass: "up",
      trendText: "+7 today",
    },
    {
      id: 4,
      platformClass: "blocked-cart",
      borderClass: "blocked-border",
      icon: <MdOutlineBlock className="icon" />,
      username: "Blocked",
      followers: "2",
      label: "tasks",
      trendIcon: <TiArrowSortedDown className="down" />,
      trendClass: "down",
      trendText: "-1 today",
    },
  ];

  return (
    <section>
      {" "}
      <div className="social-carts-holder">
        <div className="two-cart-holder">
          {dashboardData.slice(0, 2).map((item) => (
            <div
              key={item.id}
              className={`social-cart ${item.platformClass} cart-hover`}
            >
              <span className={`border ${item.borderClass}`}></span>

              <div className="social-cart-width-holder">
                <div className="username-holder">
                  {item.icon}
                  <span className="username">{item.username}</span>
                </div>

                <div className="followers">
                  <p className="num-of-followers">{item.followers}</p>
                  <p className="follow-text">{item.label}</p>
                </div>

                <div className="social-cart-stats">
                  {item.trendIcon}
                  <p className={`stats-text ${item.trendClass}`}>
                    {item.trendText}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="two-cart-holder">
          {dashboardData.slice(2, 4).map((item) => (
            <div
              key={item.id}
              className={`social-cart ${item.platformClass} cart-hover`}
            >
              <span className={`border ${item.borderClass}`}></span>

              <div className="social-cart-width-holder">
                <div className="username-holder">
                  {item.icon}
                  <span className="username">{item.username}</span>
                </div>

                <div className="followers">
                  <p className="num-of-followers">{item.followers}</p>
                  <p className="follow-text">{item.label}</p>
                </div>

                <div className="social-cart-stats">
                  {item.trendIcon}
                  <p className={`stats-text ${item.trendClass}`}>
                    {item.trendText}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Status;
