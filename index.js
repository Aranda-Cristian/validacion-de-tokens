const express = require('express');
require('dotenv').config();
const {PORT} = process.env;
const apiRouter = require ('./api/main');
const app = express();

app.use(express.json());
app.use('/api', apiRouter);


app.get('/', function(req,res,next){
    res.send("Servidor funcionando");
})

app.listen(PORT, function(error){
    if(error) { 
        console.error(error);
        process.exit(1);
    }
    console.log('Servidor funcionando en el puerto', PORT);

})