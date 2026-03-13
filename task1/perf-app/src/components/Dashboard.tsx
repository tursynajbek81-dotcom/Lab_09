import { useState, useCallback } from "react";
import { UserCard } from "./UserCard";
import { AnalyticsChart } from "./AnalyticsChart";
import { ActivityFeed } from "./ActivityFeed";
import { Button } from "./Button";

interface User {
  id: number;
  name: string;
  email: string;
}

export function Dashboard() {
  const [count, setCount] = useState(0);

  const user: User = {
    id: 1,
    name: "John Doe",
    email: "john@example.com"
  };

  const items = ["item1", "item2", "item3"];

  const handleClick = useCallback(() => {
    console.log("Button clicked");
  }, []);

  const handleIncrement = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  console.log("Dashboard render");

  return (
    <div className="dashboard">
      <h1>Dashboard (count: {count})</h1>

      <button className="increment-button" onClick={() => setCount(c => c + 1)}>
        Increment
      </button>

      <UserCard user={user} />
      <AnalyticsChart items={items} />
      <ActivityFeed />

      <div>
        <Button onClick={handleClick} label="Log Click" />
        <Button onClick={handleIncrement} label="Increment Count" />
      </div>
    </div>
  );
}