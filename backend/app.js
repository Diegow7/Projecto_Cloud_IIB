const express = require('express');
const cors = require('cors');
const app = express();
const mascotasRoutes = require('./routes/mascotas');

app.use(cors());
app.use(express.json());
app.use('/api/mascotas', mascotasRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor backend en puerto ${PORT}`));
