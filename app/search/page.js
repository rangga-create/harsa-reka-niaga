import DcHeader from "../../components/DcHeader";
import DcFooter from "../../components/DcFooter";
import SearchExplorer from "../../components/SearchExplorer";

export const metadata = {
  title: "Search Results",
  description: "Search products, categories, documentation, and articles across the Harsa Reka Niaga website.",
};

export default function SearchPage() {
  return (
    <div className="pg-search" style={{
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      background: "#FBF7EE",
      color: "#45524C",
      fontSize: "17px",
      lineHeight: "1.75",
      overflow: "hidden",
    }}>
      <DcHeader />
      <SearchExplorer />
      <DcFooter />
    </div>
  );
}
