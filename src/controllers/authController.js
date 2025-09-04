const bcrypt = require('bcrypt');
const connection = require('../db/connection');

//ACTION REGISTER

exports.postRegister = async (req, res) => {
    const { u_name, u_email, u_password } = req.body;
    const hashedPassword = await bcrypt.hash(u_password, 10); // Hasheamos la contraseña

    // Verificamos si el usuario ya existe
    const sqlCheck = "SELECT * FROM users WHERE u_name = ?";
    connection.query(sqlCheck, [u_name], (err, result) => {
        if (err) throw err;
        if (result.length === 0) {
            // Si no existe, lo creamos
            const sqlInsert = "INSERT INTO users (u_name, u_email, u_password) VALUES (?, ?, ?)";
            connection.query(sqlInsert, [u_name, u_email, hashedPassword], (err) => {
                if (err) throw err;
                // Registro exitoso, redirigimos al login
                return res.redirect('/login');
            });
        } else {
            // El usuario ya existe, mostramos el formulario de registro de nuevo
            // Puedes enviar un mensaje por query param o usar una plantilla que lo muestre
            return res.redirect('/register?error=Ya exite un usuario con ese nombre');
        }
    });
};

//ACTION LOGIN

exports.login = (req, res) => {
    const {u_name, u_password} = req.body;
    const sql = 'SELECT * FROM users WHERE u_name = ?';
    connection.query(sql, [u_name], async (err, users) => {
        if (err) throw err;
        if (users.length === 0 || !await bcrypt.compare(u_password, users[0].u_password)) { //SI EL USUARIO NO EXISTE O LA CONTRASEÑA ES INCORRECTA, MOSTRAMOS EL ERROR
            res.sendFile('login.html', { root: 'src/views' });
        } else {
            // Save session
            req.session.user = { id: users[0].u_id, username: users[0].u_name}; // Store user info in session
            res.redirect('/posts');
        }
    });   
};
// exports.postLogin = (req, res) => {
//     const {u_email, u_password} = req.body;
//     const sql = "SELECT * FROM users WHERE u_email = ?";
//     connection.query(sql, [u_email], async (err, result) => {
//         if (err) throw err;
//         if (result.length === 0){
//             res.sendFile('login.html', {error: "User does not exist", root: 'src/views'}); //SI EL USUARIO NO EXISTE, MOSTRAMOS EL ERROR
//             return;
//         }
//         const user = result[0]; //Tomamos el 1 usuario de la consulta
//         const match = await bcrypt.compare(u_password, user.u_password); //COMPARA LA CONTRASEÑA INGRESADA CON LA HASHEADA

//         if (!match) {
//             return res.render('login', {error: "Password incorrect"});
//         }

//         //Save Session
//         req.session.userId = user.u_id;
//         req.session.userName = user.userName;
//         res.redirect('/post')
//     });
// };

//LOGOUT 
exports.logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect('/');
    });
};