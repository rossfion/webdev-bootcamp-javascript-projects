const path = require('path');
const express = require('express');
const rootDir = require('./utils/path');

const adminRoutes = require('./routes/admin');
const homeRoutes = require('./routes/home');
const taskRoutes = require('./routes/tasks');

const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.set('views', 'views');

// Static assets & local Bootstrap 5
app.use(express.static(path.join(rootDir, 'public')));
app.use('/css', express.static(path.join(rootDir, 'node_modules', 'bootstrap', 'dist', 'css')));
app.use('/js', express.static(path.join(rootDir, 'node_modules', 'bootstrap', 'dist', 'js')));

// Built-in body parser
app.use(express.urlencoded({ extended: true }));

// Request logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Routes
app.use(homeRoutes);
app.use('/posts', adminRoutes);
app.use('/tasks', taskRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', {
    pageTitle: 'Page Not Found',
  });
});

app.listen(port, () => {
  console.log(`Server running at port ${port}`);
});
