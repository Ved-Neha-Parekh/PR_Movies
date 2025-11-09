import multer from "multer";

const storage = multer.diskStorage({
    destination : function(req,file,cb){
        cb(null,"uploads/");
    },
    filename : function(req,file,cb) {
        cb(null,Date.now() + "-" + file.originalname);
    }
})

const uploadImg = multer({storage : storage}).single("image");

export {uploadImg};