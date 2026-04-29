const express = require('express');
const app = express();
const users=require('user_ 400_entries.json');
app.get('/users', (req, res) => {
  res.send("Welcome to users page!");


});
app.get('/api/users', (req, res) => {
  return res.json(users);

});
app.get('/users', (req, res) => {
  const html = `
  <ul>
    ${users.map(user => `<li>${user.name}</li>`).join('')}
  </ul>`;

  res.send(html);
});
 app.get('/api/users/:id', (req, res) => {
  const id= req.params.id;
  console.log(id);;
  const user=users.find(user => user.id === id);
  return res.json(user);
 })
 app.post('/users', (req, res) => {
  //will do this with 
 })
 app.patch('/api/users/:id', (req, res) => {
  //will do this with mongodb or postman


  const newData={
    "id":401,
    "name":"John Doe",
    "email":"johndoe401@gmail.com",
    "gender":"male",
    "status":"active"
    
    
  
    

  }
 })



//   if(user){
//     return res.json(user);
//   } else {
//     return res.status(404).json({message: 'User not found'});
//   }     
// });





// app.get('/', (req, res) => {
//   res.send('Welcome to home page!');
// });
// app.use((req, res, next) => {
//  const error = new Error('Not Found');
//  error.statusCode = 404;
//  error.status="fail";
//     next(error);

 
// });
// app.use(require('./middleware/errorhandler'));
// app.listen(4000);
