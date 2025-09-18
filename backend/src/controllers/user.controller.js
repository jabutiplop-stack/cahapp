const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      // Wykluczamy hasło z odpowiedzi
      select: {
        id: true,
        email: true,
        role: true,
        canAccessSocialAutomation: true,
        canAccessMailAgent: true,
        createdAt: true,
      },
    });
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).send('Błąd serwera');
  }
};

exports.updateUser = async (req, res) => {
  const { id } = req.params;
  // Admin może zmieniać tylko te pola
  const { role, canAccessSocialAutomation, canAccessMailAgent } = req.body;

  try {
    const updatedUser = await prisma.user.update({
      where: { id: parseInt(id) },
      data: {
        role,
        canAccessSocialAutomation,
        canAccessMailAgent,
      },
    });
    res.json(updatedUser);
  } catch (error) {
    console.error(error);
    res.status(500).send('Błąd serwera');
  }
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.user.delete({
      where: { id: parseInt(id) },
    });
    res.json({ message: 'Użytkownik usunięty pomyślnie' });
  } catch (error) {
    console.error(error);
    res.status(500).send('Błąd serwera');
  }
};