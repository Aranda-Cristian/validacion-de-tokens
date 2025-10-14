const router = require('express').Router();

const usuariosRouter = require('./usuarios/main');
const middleware = require('./middleware');


router.use('/usuarios',middleware, usuariosRouter);

router.get('/', function(req,res,next){
    res.send("Archivo principal")
})

module.exports = router;