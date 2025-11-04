import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 8080; 


app.use(cors({ origin: 'http://localhost:3000' })); 
app.use(express.json()); 

// --- Rutas de API ---

// POST /api/parents - Para registrar un nuevo padre
app.post('/api/parents', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña son requeridos.' });
  }
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newParent = await prisma.parent.create({
      data: { email: email, password: hashedPassword },
    });
    res.status(201).json({ id: newParent.id, email: newParent.email });
  } catch (error: any) {
    if (error.code === 'P2002') { 
      res.status(400).json({ error: 'El email ya está registrado.' });
    } else {
      console.error("Error al crear padre:", error);
      res.status(500).json({ error: 'Ocurrió un error en el servidor.' });
    }
  }
});

// POST /api/parents/login - Para iniciar sesión
app.post('/api/parents/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña son requeridos.' });
  }
  try {
    const parent = await prisma.parent.findUnique({ where: { email: email } });
    if (!parent) {
      return res.status(401).json({ error: 'Credenciales incorrectas.' });
    }
    const passwordMatch = await bcrypt.compare(password, parent.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Credenciales incorrectas.' });
    }
    res.status(200).json({ id: parent.id, email: parent.email });
  } catch (error) {
    console.error("Error en el login:", error);
    res.status(500).json({ error: 'Ocurrió un error en el servidor.' });
  }
});

// POST /api/parents/:parentId/profiles - Para crear un perfil de niño
app.post('/api/parents/:parentId/profiles', async (req, res) => {
  const parentId = parseInt(req.params.parentId, 10);
  const { username } = req.body;
  if (isNaN(parentId)) {
    return res.status(400).json({ error: 'ID de padre inválido.' });
  }
  if (!username) {
    return res.status(400).json({ error: 'El nombre de usuario del niño es requerido.' });
  }
  try {
    const parentExists = await prisma.parent.findUnique({ where: { id: parentId } });
    if (!parentExists) {
      return res.status(404).json({ error: 'Padre no encontrado.' });
    }
    const newProfile = await prisma.childProfile.create({
      data: { username: username, parentId: parentId },
    });
    res.status(201).json(newProfile);
  } catch (error) {
    console.error("Error al crear perfil de niño:", error);
    res.status(500).json({ error: 'Ocurrió un error en el servidor.' });
  }
});

// GET /api/parents/:parentId/profiles - Obtener los perfiles de un padre
app.get('/api/parents/:parentId/profiles', async (req, res) => {
  const parentId = parseInt(req.params.parentId, 10);
  if (isNaN(parentId)) {
    return res.status(400).json({ error: 'ID de padre inválido.' });
  }
  try {
    const profiles = await prisma.childProfile.findMany({
      where: { parentId: parentId },
      orderBy: { username: 'asc' }
    });
    res.status(200).json(profiles);
  } catch (error) {
    console.error("Error al obtener perfiles de niño:", error);
    res.status(500).json({ error: 'Ocurrió un error en el servidor.' });
  }
});

// GET /api/quizzes - Para obtener la lista de todos los quizzes
app.get('/api/quizzes', async (req, res) => {
  try {
    const quizzes = await prisma.quiz.findMany({
      include: { questions: true }, 
    });
    res.status(200).json(quizzes);
  } catch (error) {
    console.error("Error al obtener quizzes:", error);
    res.status(500).json({ error: 'Ocurrió un error en el servidor.' });
  }
});

// POST /api/quiz-attempts - Para guardar un intento de quiz
app.post('/api/quiz-attempts', async (req, res) => {
  const { score, answers, childProfileId, quizId } = req.body;
  if (score === undefined || !childProfileId || !quizId) {
    return res.status(400).json({ error: 'Faltan datos requeridos (score, childProfileId, quizId).' });
  }
  try {
    const [childExists, quizExists] = await Promise.all([
      prisma.childProfile.findUnique({ where: { id: childProfileId } }),
      prisma.quiz.findUnique({ where: { id: quizId } })
    ]);
    if (!childExists) return res.status(404).json({ error: 'Perfil de niño no encontrado.' });
    if (!quizExists) return res.status(404).json({ error: 'Quiz no encontrado.' });

    const newAttempt = await prisma.quizAttempt.create({
      data: {
        score: score,
        answers: answers || undefined,
        childProfileId: childProfileId,
        quizId: quizId,
      },
    });
    res.status(201).json(newAttempt);
  } catch (error) {
    console.error("Error al guardar intento de quiz:", error);
    res.status(500).json({ error: 'Ocurrió un error en el servidor.' });
  }
});
// PUT /api/profiles/:profileId - Para actualizar un perfil de niño
app.put('/api/profiles/:profileId', async (req, res) => {
  const profileId = parseInt(req.params.profileId, 10);
  const { username } = req.body; 

  if (isNaN(profileId)) {
    return res.status(400).json({ error: 'ID de perfil inválido.' });
  }
  if (!username) {
    return res.status(400).json({ error: 'El nombre de usuario es requerido.' });
  }

  try {
    const updatedProfile = await prisma.childProfile.update({
      where: { id: profileId },
      data: { username: username },
    });
    res.status(200).json(updatedProfile); 

  } catch (error: any) {
    if (error.code === 'P2025') { 
      res.status(404).json({ error: 'Perfil de niño no encontrado.' });
    } else {
      console.error("Error al actualizar perfil de niño:", error);
      res.status(500).json({ error: 'Ocurrió un error en el servidor.' });
    }
  }
});

// DELETE /api/profiles/:profileId - Para eliminar un perfil de niño
app.delete('/api/profiles/:profileId', async (req, res) => {
  const profileId = parseInt(req.params.profileId, 10);

  if (isNaN(profileId)) {
    return res.status(400).json({ error: 'ID de perfil inválido.' });
  }

  try {
    
    await prisma.childProfile.delete({
      where: { id: profileId },
    });
    res.status(204).send(); 

  } catch (error: any) {
    if (error.code === 'P2025') { 
      res.status(404).json({ error: 'Perfil de niño no encontrado.' });
    } else {
      console.error("Error al eliminar perfil de niño:", error);
      res.status(500).json({ error: 'Ocurrió un error en el servidor.' });
    }
  }
});
// GET /api/quizzes/:id - Obtener un quiz específico por ID
app.get('/api/quizzes/:id', async (req, res) => {
  const quizId = parseInt(req.params.id, 10);

  if (isNaN(quizId)) {
    return res.status(400).json({ error: 'ID de quiz inválido.' });
  }

  try {
    const quiz = await prisma.quiz.findUnique({
      where: { id: quizId },
      include: { 
        questions: true, 
      },
    });

    if (!quiz) {
      return res.status(404).json({ error: 'Quiz no encontrado.' });
    }

    res.status(200).json(quiz); 

  } catch (error) {
    console.error(`Error al obtener quiz ${quizId}:`, error);
    res.status(500).json({ error: 'Ocurrió un error en el servidor.' });
  }
});
// --- Fin de Rutas de API ---


app.get('/', (req, res) => {
  res.json({ message: '¡El backend está funcionando! ' });
});


app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});