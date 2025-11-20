import {Strategy as localStrategy} from "passport-local";
import passport from "passport";
import bcrypt from "bcrypt";
import User from "../models/userModel.js";

// TODO EMAIL SE HO JAI THO NAME SE KRNA HEI...\\
// passport.use(new localStrategy(async(name,password,done)=>{ 
//     try {
//         let user = await User.findOne({name});

//         if (!user) return done(null,false);
//         let isValid = await bcrypt.compare(password,user.password);
//         if (!isValid) return done(null,false);

//         return done(null,user);
//     } catch (error) {
//         return done(error,false);
//     }
// }));
passport.use(new localStrategy({
    usernameField:"email",
},async(email,password,done)=>{
    try {
        let user = await User.findOne({email});

        if (!user) return done(null,false,{message:"Email not found"});
        let isValid = await bcrypt.compare(password,user.password);
        if (!isValid) return done(null,false,{message:"Wrong"});

        return done(null,user);
    } catch (error) {
        return done(error,false);
    }
}));

passport.serializeUser((user,done)=>{
    return done(null,user.id);
})

passport.deserializeUser(async(id,done)=>{
    try {
        let user = await User.findById(id);
        return done(null,user);
    } catch (error) {
        return done(error, false);
    }
})

export default passport;