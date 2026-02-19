import { useEffect, useState } from "react";

function Dash() {
  const [data, setData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [show, setShow] = useState(true);
  const [showD, setShowD] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        const response = await fetch(
          "https://dummyjson.com/users?limit=20&select=firstName,company"
        );
        const res = await response.json();
        setData(res.users);
        setFilterData(res.users);
        setIsLoading(false);
      } catch (e) {
        setIsLoading(false);
        setError(true);
      }
    }
    fetchData();
  }, []);

  function handleShow() {
    // setShow((p) => !p);
    postTask();
  }

  function handleSearch(e) {
    setSearch(e.target.value);
  }

  useEffect(() => {
    let timer = setTimeout(() => {
      setData(
        filterData.filter((m) =>
          m.company.title.toLowerCase().includes(search.toLowerCase())
        )
      );
    }, 500);
    return () => clearTimeout(timer);
  }, [filterData, search]);

  const [isDropdownVisible, setDropdownVisible] = useState(false);

  const handleMouseEnter = () => {
    setDropdownVisible(true);
  };

  const handleMouseLeave = () => {
    setDropdownVisible(false);
  };

  const postTask = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("https://dummyjson.com/todos/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          todo: "Use DummyJSON in the project",
          completed: false,
          userId: 5,
        }),
      });
      const data = await response.json();
      console.log(data);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      setError(true);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div>left</div>
        <div className="header-right">
          <div
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="main-drop-one"
          >
            <button>dropdown1</button>

            {isDropdownVisible && (
              <div className="drop-one">
                Item 1 <br />
                Item 2
              </div>
            )}
          </div>

          <div>dropdown2</div>
          <div>dropdown3</div>
          <div>dropdown4</div>
        </div>
      </header>
      <div className="body">
        <aside className="aside">main menu</aside>
        <div className="content">
          <div>
            <div className="title">Members</div>
            <div>
              <label>
                Filter
                <input
                  onChange={(e) => handleSearch(e)}
                  value={search}
                  type="text"
                  placeholder="type here..."
                />
              </label>
            </div>
          </div>
          <div className="list-container">
            {error && "Api Failed"}
            {!error && !isLoading && data?.length === 0 && "No member"}
            {!error && !isLoading && data.length > 0 && (
              <div className="list">
                {data?.map((l: any, i) => (
                  <div className="member" key={i}>
                    <div>{i + 1}</div>
                    <div className="member-title">{l.firstName}</div>
                    {show && (
                      <div className="member-status">{l.company.title}</div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
          <button onClick={(e) => handleShow(e)} className="button">
            Show
          </button>
        </div>
      </div>
      <footer className="footer">footer</footer>
    </div>
  );
}

export default Dash;
