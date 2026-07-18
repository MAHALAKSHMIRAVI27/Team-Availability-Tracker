import User from "../models/User.js";


// Get all users
export const getUsers = async (req,res)=>{
    try{
        const users = await User.find();
        res.json(users);

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};


// Add user
export const createUser = async(req,res)=>{
    try{

        const user = await User.create(req.body);

        res.status(201).json(user);

    }catch(error){

        res.status(500).json({
            message:error.message
        });
    }
};


// Update availability
export const updateAvailability = async(req,res)=>{

    try{

        const user = await User.findByIdAndUpdate(
            req.params.id,
            {
                availability:req.body.availability
            },
            {
                new:true
            }
        );

        res.json(user);

    }catch(error){

        res.status(500).json({
            message:error.message
        });
    }

};

// Delete User
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json({
      message: "User deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};