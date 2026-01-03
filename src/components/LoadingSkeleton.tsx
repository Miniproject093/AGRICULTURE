import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function LoadingSkeleton() {
  return (
    <div style={{ padding: "16px" }}>
      <Skeleton height={30} width={200} />
      <br /><br />
      <Skeleton height={120} />
      <br /><br />
      <Skeleton height={120} />
    </div>
  );
}
