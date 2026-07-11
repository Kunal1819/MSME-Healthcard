import { useState } from "react";
import { Sidebar, type Tab } from "./components/Sidebar";
import { TopNav } from "./components/TopNav";
import { AssessmentView } from "./components/AssessmentView";
import { PortfolioView } from "./components/PortfolioView";

export default function App() {
  const [tab, setTab] = useState<Tab>("assessment");
  const [selectedId, setSelectedId] = useState("shree-balaji");

  return (
    <div className="h-screen w-screen flex bg-canvas font-body text-ink">
      <Sidebar tab={tab} onTab={setTab} />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNav
          title={tab === "assessment" ? "MSME Financial Health Card" : "Portfolio Overview"}
          subtitle={
            tab === "assessment"
              ? "Alternate-data credit assessment — GST, UPI, Account Aggregator, EPFO"
              : "Cross-portfolio view across all assessed MSMEs"
          }
        />
        <div className="flex-1 overflow-auto">
          {tab === "assessment" ? (
            <AssessmentView selectedId={selectedId} onSelect={setSelectedId} />
          ) : (
            <PortfolioView
              onOpen={(id) => {
                setSelectedId(id);
                setTab("assessment");
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
