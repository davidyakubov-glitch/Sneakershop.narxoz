const jsonServer = require('json-server');
const bcrypt = require('bcryptjs');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

// Регистрация (Хеширование пароля)
server.post('/register', async (req, res) => {
  const { username, password } = req.body;
  const db = router.db;
  const userExists = db.get('users').find({ username }).value();

  if (userExists) return res.status(400).json({ error: "Пользователь уже существует" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = { id: Date.now().toString(), username, password: hashedPassword, role: "user" };
  
  db.get('users').push(newUser).write();
  res.status(201).json({ id: newUser.id, username: newUser.username });
});

// Логин (Проверка пароля)
server.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = router.db.get('users').find({ username }).value();

  if (user && await bcrypt.compare(password, user.password)) {
    res.json({ id: user.id, username: user.username, role: user.role });
  } else {
    res.status(401).json({ error: "Неверный логин или пароль" });
  }
});

server.use(router);
server.listen(3001, () => {
  console.log('--- BACKEND SERVER IS RUNNING ON PORT 3001 ---');
});