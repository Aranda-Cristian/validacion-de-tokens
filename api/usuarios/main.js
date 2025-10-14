const router = require('express').Router();
const db = require('../../conexion');

const loginRouter = require('./login');

const { hashPass } = require('@damianegreco/hashpass')

router.use('/login', loginRouter);

router.get('/', function (req, res, next) {
    const { busqueda } = req.query;
    const user =req.user;

    console.log({user})

    let sql = "SELECT * FROM users";
    let busquedaParcial = busqueda
    if (busqueda) {
        sql += " WHERE user LIKE ?";
        busquedaParcial = `%${busqueda}%`
    }



    db.query(sql, [busquedaParcial])
        .then(([rows, fields]) => {
            res.send(rows);

        })
        .catch((error) => {
            console.error(error);
            res.status(500).send('Error en la consulta');
        })
});
router.post('/', function (req, res, next) {
    const { user, pass} = req.body;

    let sql = "INSERT INTO users ( user, pass)";
    sql += " VALUES (?,?)";

    const passHash = hashPass(pass);

    db.query(sql, [user, passHash])
        .then(() => {
            res.status(201).send('usuario creado');
        })
        .catch((error) => {
            console.error(error);
            res.status(500).send('Error en la consulta');
        })
})
router.put('/:user_id', function (req, res, next) {
    const { user, pass } = req.body;
    const { user_id } = req.params;

    let sql = "UPDATE users SET user = ?, pass = ?";
    sql += " WHERE id = ?";

    db.query(sql, [user, pass, user_id])
        .then(() => {
            res.status(201).send('usuario editado');
        })
        .catch((error) => {
            console.error(error);
            res.status(500).send('Error en la consulta');
        })
})
router.delete('/:user_id', function (req, res, next) {
    const { user_id } = req.params;
    const sql = "DELETE FROM users WHERE id = ?";
    db.query(sql, [user_id])
        .then(() => {
            res.status(200).send('usuario eliminado');
        })
        .catch((error) => {
            console.error(error);
            res.status(500).send('Error en la consulta');
        })
})

module.exports = router;

