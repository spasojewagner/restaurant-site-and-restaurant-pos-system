const mongoose=require("mongoose");
const bcrypt = require("bcrypt");
const userSchema= new mongoose.Schema({
    name:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        required: true,
        validate:{
            validator: function(v){
                return /\S+@\S+\.\S+/.test(v);
            },
            message:"Email must be in valid format!"
        }
    },
    phone:{
        // A string, so the leading zero stays
        type: String,
        required: true,
        validate: {
            validator: function (v){
                return /^\+?\d{9,15}$/.test(v);
            },
            message:"Phone number must have 9 to 15 digits"
        }
    },
    password:{
        type: String,
        required: true,
    },
    role:{
        type: String,
        required: true,
    }
}, {timestamps: true, toJSON: {transform: (_doc, user) => { delete user.password; return user; }}})

userSchema.pre('save', async function(){
    if(!this.isModified('password')) return;
    const salt= await bcrypt.genSalt(10);
    this.password=await bcrypt.hash(this.password, salt);
});
module.exports=mongoose.model("User", userSchema);