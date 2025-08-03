let mascotas = [];

exports.getMascotas = (req, res) => {
  res.json(mascotas);
};

exports.createMascota = (req, res) => {
  const nueva = { id: Date.now().toString(), ...req.body };
  mascotas.push(nueva);
  res.json(nueva);
};

exports.updateMascota = (req, res) => {
  const index = mascotas.findIndex(m => m.id === req.params.id);
  if (index !== -1) {
    mascotas[index] = { ...mascotas[index], ...req.body };
    res.json(mascotas[index]);
  } else res.status(404).json({ msg: 'No encontrada' });
};

exports.deleteMascota = (req, res) => {
  mascotas = mascotas.filter(m => m.id !== req.params.id);
  res.json({ msg: 'Eliminada' });
};