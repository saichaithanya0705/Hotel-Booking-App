const mongoose = require('mongoose');

const connectWithDB = () => {
  // Suppress the deprecation warning for strictQuery
  mongoose.set('strictQuery', false);

  // Check if DB_URL is configured
  if (!process.env.DB_URL) {
    console.error('❌ ERROR: DB_URL is not defined in environment variables');
    console.log('Please add DB_URL to your .env file');
    process.exit(1);
  }

  // Connection options
  const options = {
    serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
  };

  mongoose
    .connect(process.env.DB_URL, options)
    .then(() => {
      console.log('✅ DB connected successfully');
      console.log(`📊 Connected to: ${mongoose.connection.name || 'database'}`);
    })
    .catch((err) => {
      console.error('❌ DB connection failed');
      console.error('Error details:', err.message);
      
      // Provide helpful error messages
      if (err.message.includes('authentication failed')) {
        console.log('\n💡 Tip: Check your database username and password');
      } else if (err.message.includes('ENOTFOUND')) {
        console.log('\n💡 Tip: Check your internet connection and database URL');
      } else if (err.message.includes('IP address')) {
        console.log('\n💡 Tip: Add your IP address to MongoDB Atlas Network Access');
      }
      
      process.exit(1);
    });

  // Handle connection events
  mongoose.connection.on('connected', () => {
    console.log('🔗 Mongoose connected to database');
  });

  mongoose.connection.on('error', (err) => {
    console.error('❌ Mongoose connection error:', err.message);
  });

  mongoose.connection.on('disconnected', () => {
    console.log('🔌 Mongoose disconnected');
  });

  // Graceful shutdown
  process.on('SIGINT', async () => {
    await mongoose.connection.close();
    console.log('🛑 Mongoose connection closed due to app termination');
    process.exit(0);
  });
};

module.exports = connectWithDB;
