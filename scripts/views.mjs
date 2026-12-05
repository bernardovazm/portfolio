// Prints the hidden page-view count recorded by src/components/ViewCounter.tsx.
import config from "../src/config/view-counter.json" with { type: "json" };

const base = config.endpoint.replace(/\/+$/, "");
const path = `${encodeURIComponent(config.namespace)}/${encodeURIComponent(config.key)}`;

const res = await fetch(`${base}/get/${path}`, { headers: { Accept: "application/json" } });
if (res.status === 404) {
  console.log("No views recorded yet.");
} else if (!res.ok) {
  console.error(`Counter API responded ${res.status} ${res.statusText}`);
  process.exitCode = 1;
} else {
  const { value } = await res.json();
  console.log(`${value} views (one per browser session on the production host)`);
}
console.log(`Badge: ${base}/get/${path}/shield?text=views`);
