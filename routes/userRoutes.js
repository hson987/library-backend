import express from 'express';
import User from '../models/user.js';
import authMiddleware from '../middleswares/authMiddleware.js';
import adminMiddleware from '../middleswares/authAdminMiddleware.js';

const userRouter = express.Router();

userRouter.get('/',authMiddleware ,async  (req, res) => {
  const users = await User.find();
  res.json(users);
});

userRouter.get('/:id', async (req, res) => {
  const user = await User.findOne({ _id: req.params.id });
  res.json(user);
});

userRouter.put('/:id', async (req, res) => {
  const user = await User.findOneAndUpdate(
    {_id: req.params.id},
    req.body, 
    { new: true }
  );
  res.json(user);
});

userRouter.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  await User.findByIdAndDelete({ _id: req.params.id });
  res.json({message: "success"});
});

userRouter.post('/', async (req, res) => {
  const { name, age, address } = req.body;
  await User.create({ name, age, address });
  res.send({message : "tao user thanh cong"});
});

export default userRouter;
