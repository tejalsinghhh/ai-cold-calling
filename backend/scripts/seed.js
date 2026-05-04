require("dotenv").config();
const connectDB = require("./src/config/db");
const Lead = require("./models/Lead");
const CallLog = require("./models/CallLog");
const AudioFile = require("./models/AudioFile");
const seedData = async () => {
  await connectDB();

  // Clear existing data
  await Lead.deleteMany({});
  await CallLog.deleteMany({});
  await AudioFile.deleteMany({});
  console.log("Cleared existing data");

  // Create sample leads
  const leads = await Lead.insertMany([
    {
      name: "Rahul Sharma",
      phone: "+91-9876543210",
      email: "rahul.sharma@example.com",
      company: "TechCorp India",
      status: "New",
    },
    {
      name: "Priya Mehta",
      phone: "+91-9123456780",
      email: "priya.mehta@example.com",
      company: "StartupHub",
      status: "New",
    },
    {
      name: "Amit Verma",
      phone: "+91-9988776655",
      email: "amit.verma@example.com",
      company: "RetailChain Ltd",
      status: "Contacted",
    },
  ]);
  console.log(`Seeded ${leads.length} leads`);

  // Create a sample completed call log
  const sampleCall = await CallLog.create({
    lead: leads[0]._id,
    status: "Completed",
    startedAt: new Date(Date.now() - 5 * 60 * 1000),
    endedAt: new Date(),
    durationSeconds: 300,
    transcript: [
      {
        speaker: "agent",
        text: "Hello, am I speaking with Rahul Sharma?",
        sentiment: "Neutral",
        intent: "greeting",
        audioUrl: null,
      },
      {
        speaker: "customer",
        text: "Yes, this is Rahul. Who is this?",
        sentiment: "Neutral",
        intent: "query",
        audioUrl: null,
      },
      {
        speaker: "agent",
        text: "Hi Rahul, I am calling from TechSales to tell you about our new product.",
        sentiment: "Positive",
        intent: "pitch",
        audioUrl: null,
      },
      {
        speaker: "customer",
        text: "Okay, I am interested. Tell me more.",
        sentiment: "Positive",
        intent: "interest",
        audioUrl: null,
      },
    ],
    overallSentiment: "Positive",
    outcome: "Interested",
  });
  console.log(`Seeded 1 sample call log: ${sampleCall._id}`);

  // Update lead after call
  await Lead.findByIdAndUpdate(leads[0]._id, {
    totalCalls: 1,
    lastCallAt: new Date(),
    status: "Contacted",
  });

  console.log("Database seeded successfully!");
  process.exit(0);
};

seedData().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});