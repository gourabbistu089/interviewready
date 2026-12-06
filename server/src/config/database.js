const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

// One shared connection per process. On Vercel each serverless instance
// reuses it across requests instead of reconnecting every time.
let connecting = null;

const connectDB = () => {
  if (mongoose.connection.readyState === 1) return Promise.resolve(mongoose);
  if (!connecting) {
    connecting = mongoose
      .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 })
      .catch((err) => {
        connecting = null; // let the next request retry
        throw err;
      });
  }
  return connecting;
};

module.exports = { connectDB };
