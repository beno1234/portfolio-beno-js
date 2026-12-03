export const projectsData = [
  {
    id: 1,
    name: { pt: "Site da Bmouse Productions", en: "Bmouse Productions website" },
    description: {
      pt: "Site completo da Bmouse Productions. No frontend, React, TypeScript e Vite com Tailwind CSS. No backend, Node.js e PHP com MySQL, envio de e-mails com Nodemailer e arquivos no AWS S3. Fiz da interface à integração com os serviços externos.",
      en: "Full website for Bmouse Productions. Frontend with React, TypeScript and Vite styled with Tailwind CSS. Backend with Node.js and PHP on MySQL, email delivery with Nodemailer and file storage on AWS S3. I built everything from the interface to the external service integrations.",
    },
    tools: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "PHP", "MySQL", "Nodemailer", "AWS S3"],
    role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
  },
  {
    id: 2,
    name: { pt: "Site do diretor Jayme Monjardim", en: "Director Jayme Monjardim's website" },
    description: {
      pt: "Site oficial do diretor Jayme Monjardim, feito com a equipe de design a partir das telas no Figma. Transformei o layout em código responsivo e rápido e implementei o envio de mensagens por e-mail direto do site.",
      en: "Official website of director Jayme Monjardim, built with a design team from Figma screens. I turned the layout into fast, responsive code and implemented email messaging straight from the site.",
    },
    tools: ["React", "TypeScript", "Vite", "Tailwind CSS", "Nodemailer"],
    role: { pt: "Desenvolvedor Front-end", en: "Front-end Developer" },
  },
  {
    id: 3,
    name: { pt: "Lista de tarefas com autenticação", en: "To-do list with authentication" },
    description: {
      pt: "Aplicação full stack de tarefas com login. Cada usuário tem suas próprias tarefas, com criação, edição e exclusão seguras. Fiz frontend e backend, incluindo rotas, controllers e integração com banco relacional.",
      en: "Full stack to-do app with login. Each user has their own tasks, with secure create, edit and delete. I built both frontend and backend, including routes, controllers and relational database integration.",
    },
    tools: ["Vue.js", "Styled Components", "NestJS", "Express", "TypeScript", "PostgreSQL"],
    role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
  },
  {
    id: 4,
    name: { pt: "Serviço de notificações em NestJS", en: "NestJS notification service" },
    description: {
      pt: "Backend em NestJS para envio e gerenciamento de notificações, com arquitetura em camadas (controllers, services e infraestrutura), Prisma para o banco de dados e testes unitários com Jest.",
      en: "NestJS backend for sending and managing notifications, with a layered architecture (controllers, services and infrastructure), Prisma for the database and unit tests with Jest.",
    },
    tools: ["NestJS", "TypeScript", "Prisma", "Jest"],
    role: { pt: "Desenvolvedor Back-end", en: "Back-end Developer" },
  },
  {
    id: 5,
    name: { pt: "Sistema de vacinação contra a COVID-19", en: "COVID-19 vaccination system" },
    description: {
      pt: "Sistema para controle da vacinação contra a COVID-19. Implementei a lógica de negócio, a integração com MySQL e Oracle e os endpoints de cadastro, agendamento e registro de doses.",
      en: "System to manage COVID-19 vaccination. I implemented the business logic, MySQL and Oracle integration, and the endpoints for registration, scheduling and dose records.",
    },
    tools: ["Java", "MySQL", "Oracle"],
    role: { pt: "Desenvolvedor Back-end", en: "Back-end Developer" },
  },
];
