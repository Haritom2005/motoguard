import { useState, useEffect } from "react";
import API_BASE_URL from "../config/api";

export default function useCollection(collectionName) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/${collectionName}/all`);
        const json = await response.json();
        setData(json);
      } catch (error) {
        console.error("useCollection error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [collectionName]);

  return { data, loading };
}
