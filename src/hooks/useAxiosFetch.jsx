import { useEffect, useState } from "react";
import axios from "axios";

const useAxioFetch = (dataUrl) => {
  const [data, setData] = useState([]);
  const [fetchError, setFetchError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const source = new AbortController();
    const fetchData = async (url) => {
      setIsLoading(true);
      try {
        const { data } = await axios.get(url, { signal: source.signal });

        if (isMounted) {
          setData(data);
          setFetchError(null);
        }
      } catch (error) {
        if (isMounted) {
          setFetchError(error.message);
          setData([]);
        }
      } finally {
        if (isMounted) {
          isMounted && setTimeout(() => setIsLoading(false), 2000);
        }
      }
    };
    fetchData(dataUrl);
    const cleanUp = () => {
      isMounted = false;
      source.abort();
    };
    return cleanUp;
  }, [dataUrl]);
  return { data, fetchError, isLoading };
};

export default useAxioFetch;

// Schedule a task
