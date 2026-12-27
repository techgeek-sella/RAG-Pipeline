import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";


const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

const queryText = "Ganhti";

const results = await client.query("quotes", {
    query: {
        text: queryText,
        model: "sentence-transformers/all-MiniLM-L6-v2",
    },
    with_payload: true,
    limit: 1,
});

for (const result of results.points) {
    console.log(`quote: ${result.payload?.quote || "N/A"}`);
    console.log(`author: ${result.payload?.author}`);
    console.log("---");
}