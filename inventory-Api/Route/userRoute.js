const express = require('express')
const userDB = require('../model/userDB')
const userRoute = express.Router()
const multer = require("multer")
const path = require('path');
const fs = require('fs');
const dataq = {
    name:'jasper',
    username: 'jas',
    password: 'word',
    priv: 'admin'
}
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log('Created uploads directory:', uploadDir);
} else {
  console.log('Uploads directory already exists:', uploadDir);
}

// Set up Multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    console.log('Setting destination to:', uploadDir);
    cb(null, uploadDir); // Use the full path of the uploads directory
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const filename = Date.now() + ext;
    console.log('Saving file as:', filename);
    cb(null, filename); // Rename uploaded files with a unique name
  }
});

const upload = multer({ storage: storage });

// Serve static files from the uploads directory
userRoute.use('/uploads', express.static(uploadDir));



userRoute.route('/')
    .get(async(req,res, next)=>{
        try {
            const data = await userDB.findAll(req.body)
            console.log("the body" +req.body)
                res.json(data)
        } catch (w) {
            console.log("Error on user route: "+w)
            res.json({error: true, msg: `error on: ${w}`})
        }      
    })
    .post(async(req,res, next)=>{
        try {
            const data = await userDB.create(req.body)
            console.log("the body" +req.body)
                res.json({error:false, msg:'user saved'})
        } catch (w) {
            console.log("Error on user route: "+w)
            res.json({error: true, msg: `error on: ${w}`})
        }      
    })
    userRoute.route("/login/:username")
        .get(async(req,res)=>{
            try {
                const data = await userDB.findAll({where:{username:req.params.username}})
                res.json(data)
            } catch (error) {
                console.log(`error on login : ${errpr}`)
                res.json({error})
            }
        })
    userRoute.route('/upload')
    .post(upload.single('image'), async (req, res) => {
      try {
        if (!req.file) {
          console.log('Error: No file uploaded');
          return res.status(400).send('No file uploaded.');
        }
        console.log('POST request on /expenses/upload');
        const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
        res.send(req.file.filename)
      } catch (error) {
        console.log('Server Error:', error);
        res.json({ msg: `Server error ${error}` });
      }
    });

    userRoute.get('/image/:filename', (req, res) => {

        const filename = req.params.filename;
        const filePath = path.join(uploadDir, filename);
      
        // Check if the file exists
        fs.access(filePath, fs.constants.F_OK, (err) => {
          if (err) {
            console.log('File not found:', filePath);
            return res.status(404).send('File not found');
          }
      
          // Read the file and send it as a byte array
          fs.readFile(filePath, (err, data) => {
            if (err) {
              console.log('Error reading file:', filePath);
              return res.status(500).send('Error reading file');
            }
      
            res.writeHead(200, {
              'Content-Type': 'application/octet-stream',
              'Content-Length': data.length
            });
            res.end(data);
          });
        });
      });

module.exports = userRoute