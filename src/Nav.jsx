import { NavLink } from "react-router-dom";
import { useEffect } from "react";
import { useStoreState, useStoreActions } from "easy-peasy";
const Nav = () => {
  const posts = useStoreState((state) => state.posts);
  const search = useStoreState((state) => state.search);
  const setSearch = useStoreActions((actions) => actions.setSearch);
  const setSearchResults = useStoreActions(
    (actions) => actions.setSearchResults,
  );

  useEffect(() => {
    const filteredResult = posts.filter(
      (post) =>
        post.title.toLowerCase().includes(search.toLowerCase().trim()) ||
        post.body.toLowerCase().includes(search.toLowerCase().trim()),
    );
    setSearchResults([...filteredResult].reverse());
  }, [posts, search, setSearchResults]);
  const navClass = ({ isActive }) => (isActive ? "active-style" : "");
  return (
    <nav className="Nav" onSubmit={(e) => e.preventDefault()}>
      <form className="searchForm" action="">
        <label htmlFor="search">Search Posts</label>
        <input
          id="search"
          type="text"
          placeholder="Search Posts"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>
      <ul>
        <li>
          <NavLink to="/" className={navClass}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/post" className={navClass}>
            Post
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
