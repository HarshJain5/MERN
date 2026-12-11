const multer = require('multer')
const path = require('path')

let storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null, path.join(__dirname, '..', 'public'))
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+file.originalname)
    }
})

// let storage = multer.memoryStorage()

module.exports = multer({storage: storage})