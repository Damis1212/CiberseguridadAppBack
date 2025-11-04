import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Empezando a sembrar datos...');

  await prisma.quizAttempt.deleteMany({});
  await prisma.question.deleteMany({});
  await prisma.quiz.deleteMany({});
  console.log('Datos antiguos eliminados (si existían).');


  const diagnosticoQuiz = await prisma.quiz.create({
    data: {
      title: 'Cuestionario Diagnóstico: Aprendiendo a Navegar Seguro',
      description: 'Identifica tu nivel de conocimiento sobre ciberseguridad.',
      questions: {
        create: [
          
          {
            text: '¿Tienes computadora, tableta o celular en casa?',
            options: ['Sí', 'No'],
            correctAnswer: 'Sí', 
          },
          {
            text: '¿Sabes usar el internet para buscar información o juegos?',
            options: ['Sí', 'Un poco', 'No'],
            correctAnswer: 'Sí', 
          },
          {
            text: '¿Quién te enseña a usar la tecnología?',
            options: ['Papás', 'Maestros', 'Yo solo(a)', 'Otra persona'],
            correctAnswer: 'Papás',
          },
          {
            text: '¿Cuánto tiempo usas internet al día?',
            options: ['Menos de 1 hora', '1 a 3 horas', 'Más de 3 horas'],
            correctAnswer: 'Menos de 1 hora', 
          },
          
          {
            text: '¿Sabes qué es una contraseña?',
            options: ['Sí', 'No', 'No estoy seguro(a)'],
            correctAnswer: 'Sí',
          },
          {
            text: '¿Compartes tus contraseñas con alguien?',
            options: ['Sí', 'No', 'A veces'],
            correctAnswer: 'No', 
          },
          {
            text: 'Si un desconocido te habla por internet, ¿qué haces?',
            options: ['Le contesto', 'No le hablo', 'Le cuento a un adulto'],
            correctAnswer: 'Le cuento a un adulto', 
          },
          {
            text: '¿Sabes qué hacer si ves algo que te asusta en línea?',
            options: ['Lo cierro y lo ignoro', 'Lo comento con un adulto', 'No sé qué hacer'],
            correctAnswer: 'Lo comento con un adulto', 
          },
          
          {
            text: '¿Te gusta aprender cosas nuevas usando tecnología?',
            options: ['Mucho 😊', 'Un poco 😐', 'Nada 😞'],
            correctAnswer: 'Mucho 😊', 
          },
          {
            text: '¿Has aprendido algo importante con videos o juegos educativos?',
            options: ['Sí', 'No', 'No recuerdo'],
            correctAnswer: 'Sí',
          },
          {
            text: '¿Sabes cómo proteger tu información personal en línea?',
            options: ['Sí', 'Un poco', 'No'],
            correctAnswer: 'Sí',
          },
          {
            text: '¿Qué te gustaría aprender sobre internet?',
            options: ['Cómo cuidarme', 'Cómo usar apps', 'Cómo aprender jugando', 'Otra cosa'],
            correctAnswer: 'Cómo cuidarme', 
          },
        ],
      },
    },
    include: {
      questions: true, 
    },
  });

  console.log('Quiz Diagnóstico creado:', diagnosticoQuiz);

  console.log('Creando Quiz: Contraseñas Seguras...');
  const contrasenasQuiz = await prisma.quiz.create({
    data: {
      title: 'Super Contraseñas',
      description: '¿Qué tan secreta es tu clave secreta?',
      questions: {
        create: [
          {
            text: '¿Cuál contraseña es MÁS segura?',
            options: ['123456', 'miperrofirulais', 'Sol#Luna*Estrella7'],
            correctAnswer: 'Sol#Luna*Estrella7', 
          },
          {
            text: 'Si un amigo te pide tu contraseña para ayudarte en un juego, ¿se la das?',
            options: ['Sí, es mi amigo', 'No, las contraseñas no se comparten', 'Le doy una pista'],
            correctAnswer: 'No, las contraseñas no se comparten',
          },
          {
            text: '¿Es buena idea usar la misma contraseña para todo?',
            options: ['Sí, es más fácil de recordar', 'No, si descubren una, saben todas', 'Depende'],
            correctAnswer: 'No, si descubren una, saben todas',
          },
          {
            text: '¿Dónde deberías guardar tus contraseñas?',
            options: ['En un papel pegado a la pantalla', 'En mi memoria o con ayuda de un adulto', 'En un chat con amigos'],
            correctAnswer: 'En mi memoria o con ayuda de un adulto',
          },
          {
            text: 'Si olvidas tu contraseña, ¿qué es lo mejor que puedes hacer?',
            options: ['Intentar adivinarla muchas veces', 'Pedirle ayuda a un adulto para recuperarla', 'Crear una cuenta nueva'],
            correctAnswer: 'Pedirle ayuda a un adulto para recuperarla',
          },
        ],
      },
    },
     include: { questions: true },
  });
  console.log('Quiz Contraseñas Seguras creado:', contrasenasQuiz);


  console.log('Creando Quiz: Información Personal...');
  const infoPersonalQuiz = await prisma.quiz.create({
    data: {
      title: '¡Mis Datos Secretos!',
      description: '¿Qué información debes cuidar en internet?',
      questions: {
        create: [
          {
            text: '¿Cuál de estos datos es "información personal"?',
            options: ['Tu color favorito', 'Tu dirección', 'Tu personaje de juego favorito'],
            correctAnswer: 'Tu dirección',
          },
          {
            text: 'Si una página web te pide tu nombre completo y edad para jugar, ¿qué haces?',
            options: ['Los escribo para poder jugar', 'Le pregunto a un adulto antes de escribir algo', 'Invento datos falsos'],
            correctAnswer: 'Le pregunto a un adulto antes de escribir algo',
          },
          {
            text: '¿Es seguro publicar fotos con el uniforme de tu escuela?',
            options: ['Sí, no pasa nada', 'No, porque dice dónde estudio', 'Solo si mis amigos también lo hacen'],
            correctAnswer: 'No, porque dice dónde estudio',
          },
          {
            text: 'Un juego te ofrece premios si compartes el número de teléfono de tus papás. ¿Lo haces?',
            options: ['Sí, para ganar el premio', 'No, nunca comparto números sin permiso', 'Le pregunto a mi hermano mayor'],
            correctAnswer: 'No, nunca comparto números sin permiso',
          },
          {
            text: '¿Por qué es importante cuidar tu información personal?',
            options: ['Para que no me regañen', 'Para evitar que desconocidos sepan cosas de mí', 'Porque me lo dijo mi mamá'],
            correctAnswer: 'Para evitar que desconocidos sepan cosas de mí',
          },
        ],
      },
    },
    include: { questions: true },
  });
  console.log('Quiz Información Personal creado:', infoPersonalQuiz);



  console.log(' Siembra completada.');
}

main()
  .catch((e) => {
    console.error('Error durante la siembra:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });