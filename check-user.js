const mongoose = require('mongoose');

async function checkUser() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://developerannepaul:wz2xXnSTuJADd9wQ@cluster0.pwhb74a.mongodb.net/ARDECO?retryWrites=true&w=majority', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    // Explicitly target the collection 'customerlogin'
    const User = mongoose.model('User', new mongoose.Schema({
      email: String,
      password: { type: String, select: true }
    }), 'customerlogin');

    const user = await User.findOne({ email: 'mranand.cse@gmail.com' });
    console.log("Mongo User:", user);
    
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

checkUser();
