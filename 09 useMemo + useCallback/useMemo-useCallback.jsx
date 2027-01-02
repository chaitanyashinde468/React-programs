import React, {
  useState,
  useMemo,
  useCallback,
  memo
} from "react";

// Example 1: useMemo - Expensive Calculation
function SquareCalculator() {
  const [number, setNumber] = useState(2);
  const [count, setCount] = useState(0);

  const squaredValue = useMemo(() => {
    console.log("Calculating square...");

    return number * number;
  }, [number]);

  return (
    <div>
      <h2>Example 1: useMemo</h2>

      <p>Number: {number}</p>
      <p>Square: {squaredValue}</p>

      <button onClick={() => setNumber(prev => prev + 1)}>
        Change Number
      </button>

      <button onClick={() => setCount(prev => prev + 1)}>
        Count: {count}
      </button>
    </div>
  );
}

// Example 2: useMemo - Campaign Filtering
function CampaignList() {
  const [campaigns] = useState([
    { id: 1, name: "Campaign A", status: "Active" },
    { id: 2, name: "Campaign B", status: "Inactive" },
    { id: 3, name: "Campaign C", status: "Active" },
    { id: 4, name: "Campaign D", status: "Inactive" }
  ]);

  const [count, setCount] = useState(0);

  const activeCampaigns = useMemo(() => {
    console.log("Filtering campaigns...");

    return campaigns.filter(
      campaign => campaign.status === "Active"
    );
  }, [campaigns]);

  return (
    <div>
      <h2>Example 2: Campaign Filtering</h2>

      {activeCampaigns.map(campaign => (
        <p key={campaign.id}>
          {campaign.name}
        </p>
      ))}

      <button onClick={() => setCount(prev => prev + 1)}>
        Count: {count}
      </button>
    </div>
  );
}

// Example 3: useCallback Without React.memo
function NormalChild({ handleClick }) {
  console.log("Normal Child Rendered");

  return (
    <button onClick={handleClick}>
      Normal Child Button
    </button>
  );
}

function ParentWithoutMemo() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Normal child button clicked");
  }, []);

  return (
    <div>
      <h2>Example 3: useCallback Without React.memo</h2>

      <p>Count: {count}</p>

      <button onClick={() => setCount(prev => prev + 1)}>
        Increment
      </button>

      <NormalChild handleClick={handleClick} />
    </div>
  );
}

// Example 4: useCallback With React.memo
const MemoChild = memo(function MemoChild({ handleClick }) {
  console.log("Memo Child Rendered");

  return (
    <button onClick={handleClick}>
      Memo Child Button
    </button>
  );
});

function ParentWithMemo() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Memo child button clicked");
  }, []);

  return (
    <div>
      <h2>Example 4: useCallback With React.memo</h2>

      <p>Count: {count}</p>

      <button onClick={() => setCount(prev => prev + 1)}>
        Increment
      </button>

      <MemoChild handleClick={handleClick} />
    </div>
  );
}

// Main Component
function App() {
  return (
    <div>
      <h1>React useMemo and useCallback Examples</h1>

      <SquareCalculator />
      <hr />

      <CampaignList />
      <hr />

      <ParentWithoutMemo />
      <hr />

      <ParentWithMemo />
    </div>
  );
}

export default App;

Expected console behaviour
Example	          Action	    Expected behaviour
SquareCalculator	Click       Count	Square calculation does not run again
SquareCalculator	Change      Number	Square calculation runs again
CampaignList	    Click       Count	Filtering does not run again
NormalChild	      Increment	  Child renders again
MemoChild	        Increment	  Child does not render again

Important learning point: Example 3 and Example 4 demonstrate why useCallback is more useful when combined with React.memo.
