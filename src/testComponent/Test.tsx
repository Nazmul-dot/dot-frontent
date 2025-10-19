import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useEffect } from 'react';

const Test = () => {

  useEffect(() => {
    console.log("hello testing.......................")
  }, []);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["get-test"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:7001/api/public/test");
      return res.data; // <-- only the data part
    }
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error occurred while fetching data</div>;

  console.log("API data -------------------->", data);

  return (
    <div>
      <h1>API Test Result:</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default Test;
