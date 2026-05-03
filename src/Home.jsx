// import React from "react";
import { useStoreState } from "easy-peasy";
import Feed from "./Feed";
import { Loader } from "lucide-react";
import { RefreshCwOff } from "lucide-react";
const Home = ({ fetchError, isLoading }) => {
  const searchResults = useStoreState((state) => state.searchResults);
  return (
    <main className="Home">
      {/* 1. Show Loading Spinner */}
      {isLoading && (
        <div className="spinner">
          <Loader />
          <p>Loading...</p>
        </div>
      )}

      {!isLoading && fetchError && (
        <div className="spinner">
          <RefreshCwOff />
          <h3 style={{ color: "red" }}>{fetchError}</h3>
        </div>
      )}

      {!isLoading && !fetchError && (
        <>
          {searchResults.length ? (
            <Feed posts={searchResults} />
          ) : (
            <p className="statusMsg">No posts to display.</p>
          )}
        </>
      )}
    </main>
  );
};

export default Home;
