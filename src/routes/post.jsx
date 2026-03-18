import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import {
  fetcherWithFetch,
  getRequestWithNativeFetch,
} from "../lib/fetcherWithFetch";

export default function Post() {
  const [postId] = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchSinglePost = async () => {
      try {
        const postData = await getRequestWithNativeFetch(
          `https://jsonplaceholder.typicode.com/posts/${postId}`,
          controller.signal,
        );
        setError(null);
        setData(postData);
      } catch (err) {
        if (err.status === "AbortError") {
          console.log("Aborted");
          return;
        }
        setError(err);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSinglePost();
    return () => controller.abort();
  }, [postId]);

  return (
    <>
      {loading && <div className="text-xl font-medium">A moment please...</div>}
      {error && <div className="text-red-700">{error}</div>}
      <article>
        <h1 className="text-xl md:text-2xl font-medium mb-6">{data?.title}</h1>
        <p>{data?.body}</p>
      </article>
    </>
  );
}
