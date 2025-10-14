const router = require('express').Router();
const db = require('../../conexion');
const { verificarPass, generarToken } = require('@damianegreco/hashpass');
const { TOKEN_SECRET } = process.env;
router.post('/', function (req, res, next) {
    const { user, pass } = req.body;

    let sql = "SELECT id,user,pass FROM users";
    sql += " WHERE user = ?";
    db.query(sql, [user])
    .then(([usuarios]) => {
        if(usuarios && usuarios.length === 1){
            const usuario = usuarios[0];
            if(verificarPass(pass, usuario.pass)){

                const token = generarToken(TOKEN_SECRET, 4, {user: usuario.user})


                res.status(200).json({status: 'ok', token});
            }else{
                console.error("Contraseña incorrecta");
                res.status(401).send('Usuario y/o contraseña incorrectas');
            }
        } else {
            console.error("Usuario no encontrado");
            res.status(401).send('Usuario y/o contraseña incorrecta');
            return;
        }

    })
    .catch((error) => {
        console.error(error);

        res.status(500).send('Error en la consulta');
    })
    
});

module.exports = router;