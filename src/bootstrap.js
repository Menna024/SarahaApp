import dotenv from 'dotenv/config.js';
import authRouter from './modules/authModule/auth.controller.js';
import messageRouter from './modules/messageModule/message.controller.js';
import userRouter from './modules/userModule/user.controller.js';
import connectDB from './DB/connection.js';
const startApp = (app, express) => {

const PORT = process.env.PORT;
console.log("Starting the application...", process.env.PORT);
app.use(express.json());

const whitelist = ['http://localhost:3000', undefined];
app.use(cors({
  origin: function (origin, callback) {
    if (whitelist.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
}}));  

app.use(helmet());
app.use(rateLimit(
  {
    windowMs: 10 * 1000,
    max: 3 ,
    message: 'Too many requests from this IP, please try again after a while'
  }
));  
connectDB(); 

app.use('/auth', authRouter);
app.use('/messages', messageRouter);
app.use('/users', userRouter);

app.use((err,req,res,next)=>{
  res.status(err.cause || 500).json({
    message: err.message || 'Internal Server Error',
    stack: err.stack
  });
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
}

export default startApp;