import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";


const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

await client.createCollection("quotes", {
    vectors: { size: 384, distance: "Cosine" },
});

const quotes = [
  ["Be yourself; everyone else is already taken.", "Oscar Wilde"],
  ["I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.", "Marilyn Monroe"],
  ["So many books, so little time.", "Frank Zappa"],
  ["Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.", "Albert Einstein"],
  ["You know you're in love when you can't fall asleep because reality is finally better than your dreams.", "Dr. Seuss"],
  ["You only live once, but if you do it right, once is enough.", "Mae West"],
  ["Be the change that you wish to see in the world.", "Mahatma Gandhi"],
  ["In three words I can sum up everything I've learned about life: it goes on.", "Robert Frost"],
  ["If you want to know what a man's like, take a good look at how he treats his inferiors, not his equals.", "J.K. Rowling"],
  ["Don’t walk in front of me… I may not follow\nDon’t walk behind me… I may not lead\nWalk beside me… just be my friend", "Albert Camus"],
  ["If you tell the truth, you don't have to remember anything.", "Mark Twain"]];


const points = quotes.map((qItem, idx) => ({
    id: idx,
    vector: {
        text: `${qItem[0]} ${qItem[1]}`,
        model: "sentence-transformers/all-MiniLM-L6-v2",
    },
    payload: {
        quote: qItem[0],
        author: qItem[1]
    },
}));

await client.upsert("quotes", { points });