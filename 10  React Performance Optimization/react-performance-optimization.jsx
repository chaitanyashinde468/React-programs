```jsx
import React, {
  memo,
  useCallback,
  useMemo,
  useState,
} from "react";

// Sample campaign data
const campaigns = [
  { id: 101, name: "Healthcare Campaign", status: "Active" },
  { id: 102, name: "Finance Campaign", status: "Draft" },
  { id: 103, name: "IT Campaign", status: "Active" },
  { id: 104, name: "Retail Campaign", status: "Completed" },
];

// Example 1: React.memo
const CampaignHeading = memo(function CampaignHeading({ title }) {
  console.log("CampaignHeading rendered");

  return <h2>{title}</h2>;
});

function MemoExample() {
  const [count, setCount] = useState(0);

  return (
    <section>
      <h3>1. React.memo Example</h3>

      <p>Count: {count}</p>

      <button onClick={() => setCount((prev) => prev + 1)}>
        Increment
      </button>

      <CampaignHeading title="Campaign Dashboard" />
    </section>
  );
}

// Example 2: useMemo
function CampaignFilterExample() {
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);

  const filteredCampaigns = useMemo(() => {
    console.log("Filtering campaigns...");

    return campaigns.filter((campaign) =>
      campaign.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <section>
      <h3>2. useMemo Example</h3>

      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search campaigns"
      />

      <button onClick={() => setCount((prev) => prev + 1)}>
        Count: {count}
      </button>

      <ul>
        {filteredCampaigns.map((campaign) => (
          <li key={campaign.id}>
            {campaign.name} - {campaign.status}
          </li>
        ))}
      </ul>
    </section>
  );
}

// Example 3: useCallback + React.memo
const CampaignAction = memo(function CampaignAction({ onSelect }) {
  console.log("CampaignAction rendered");

  return (
    <button onClick={onSelect}>
      Select Campaign
    </button>
  );
});

function CallbackExample() {
  const [count, setCount] = useState(0);

  const handleSelect = useCallback(() => {
    console.log("Campaign selected");
  }, []);

  return (
    <section>
      <h3>3. useCallback Example</h3>

      <p>Count: {count}</p>

      <button onClick={() => setCount((prev) => prev + 1)}>
        Increment
      </button>

      <CampaignAction onSelect={handleSelect} />
    </section>
  );
}

// Example 4: Stable keys in lists
function StableKeyExample() {
  return (
    <section>
      <h3>4. Stable Key Example</h3>

      <ul>
        {campaigns.map((campaign) => (
          <li key={campaign.id}>
            {campaign.name}
          </li>
        ))}
      </ul>
    </section>
  );
}

// Example 5: State colocation
function CampaignSearch() {
  const [search, setSearch] = useState("");

  const filteredCampaigns = campaigns.filter((campaign) =>
    campaign.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <h3>5. State Colocation Example</h3>

      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search inside this component"
      />

      {filteredCampaigns.map((campaign) => (
        <p key={campaign.id}>{campaign.name}</p>
      ))}
    </section>
  );
}

function App() {
  return (
    <main>
      <h1>React Performance Optimization</h1>

      <MemoExample />
      <hr />

      <CampaignFilterExample />
      <hr />

      <CallbackExample />
      <hr />

      <StableKeyExample />
      <hr />

      <CampaignSearch />
    </main>
  );
}

export default App;
```
