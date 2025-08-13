
import fastify  from "fastify"
import crypto from "node:crypto"

const server = fastify({
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
      },
    },
  },
});


const courses = [
  { id:'1', title: 'Curso de Node.js'},
  { id:'2', title: 'Curso de React'},
  { id:'3', title: 'Curso de React Native'},
]

server.get('/courses', () => {
  return {courses}
})

server.get('/courses/:id', (request, reply) => {
  type Params = {
    id: string
  }
  const parans = request.params as Params
  const courseID = parans.id

  const course = courses.find(course => course.id === courseID)

  if(course) {
    return { course}
  }

  return reply.status(404)
})

server.post('/courses', (request, reply) => {
  const coursesId = crypto.randomUUID()

  type Body = {
    title: string
  }
  const paramsBody = request.body as Body
  const courseTitle = paramsBody.title
 
  if(!courseTitle) {
    return reply.status(400).send({ message: 'Titulo obrigatorio'})
  }

  courses.push({ id: coursesId, title: courseTitle})
  return reply.status(201).send({coursesId})
})

server.listen({port: 3333}).then(() => {
  console.log('http server running!')
})