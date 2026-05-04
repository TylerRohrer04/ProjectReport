import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());



import applicationsRoutes from './routes/applications.js';
import authRoutes from './routes/auth.js';

app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationsRoutes);

app.get('/', (req, res) => {
  res.send('AIMS Backend Running');
});

const PORT = process.env.PORT || 5000;

mongoose.connect('mongodb+srv://tylerrohrer2004_db_user:u6kagHaubLHZ9QZ7@cluster0.slfphai.mongodb.net/', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch((err) => console.error(err));
