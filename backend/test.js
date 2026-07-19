import { MongoClient } from "mongodb";

const uri =
  "mongodb+srv://pragathijimmy_db_user:SkillBridge2026@pragathiraj.gtjo331.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(uri);

try {
  await client.connect();
  console.log("✅ Connected!");
} catch (err) {
  console.error(err);
} finally {
  await client.close();
}