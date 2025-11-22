const userModel = require("../Model/user");
const nodemailer = require('nodemailer')
const bcrypt = require('bcryptjs');

 //Email Setup
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
    tls: {
        rejectUnauthorized: false // <<< ADD THIS
    }
});


//Register User
exports.register = async (req, res) => {
    const { userName, email, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);
    await userModel.create({userName, email, password: hashed });

    res.send('User registered');
};

//forgot password - send otp

exports.forgotPassword = async (req, res) => {
    const { email } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) return res.send("if user, OTP sent");

    //generate 6 digit otp
    const otp = Math.floor(100000 + Math.random()  * 900000).toString();

    user.otp = otp;
    user.otpExpiry = Date.now() + 5 * 60 * 1000; // 5 times
    await user.save();
    await transporter.sendMail({
       to: user.email,
       from: process.env.EMAIL_USER,
       subject: "your OTP code",
       text: `your OTP is: ${otp}`
    });
    res.send("OTP sent");
    
};

//verify otp
exports.verifyOtp = async (req, res) => {
    const { email, otp } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) return res.status(400).send('Invalid email');

    if (user.otp !== otp) return res.status(400).send("Invalid OTP");

    if (user.otpExpiry < Date.now())
        return res.status(400).send("OTP expired");

    res.send("OTP verified");
};

// reset password after otp verified
exports.resetPassword = async (req,res) => {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email});
    if (!user) return res.status(400).send("user not found");

    const hashed = await bcrypt.hash(password,10);

    user.password = hashed;
    user.otp = null;
    user.otpExpiry = null;

    await user.save();
    res.send("password reset succesaful");

};

// login user

exports.login = async (req, res) => {
    const{ email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) return res.status(400).send(" user does not exist");


const isMatch = await bcrypt.compare(password, user.password);
if (!isMatch) return res.status(400).send("invalid password");

res.send("Login successful");
};