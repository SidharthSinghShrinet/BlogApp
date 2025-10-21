let {Router} = require('express');
const { registerUser, loginUser, logoutUser, updateUserDetails, deleteUserProfile, userProfile } = require('../controllers/user.controller');
const { authenticate } = require('../middlewares/auth.middleware');
let router = Router();

router.post('/register',registerUser);
router.post('/login',loginUser);
router.get('/logout',authenticate,logoutUser);
router.get('/me/:id',userProfile);
router.patch('/update-profile/:id',authenticate,updateUserDetails);
router.delete('/delete-profile/:id',authenticate,deleteUserProfile);

module.exports  = router;