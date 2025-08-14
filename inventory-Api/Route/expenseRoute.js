const express = require('express');
const expenseDB = require('../model/expensesDB');
const expenseRoute = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure the uploads directory exists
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
expenseRoute.use('/uploads', express.static(uploadDir));

expenseRoute.route('/')
  .get(async (req, res) => {
    try {
      const data = await expenseDB.findAll();
      console.log('GET request on /expense');
      res.json(data);
    } catch (error) {
      console.log('Server Error:', error);
      res.json({ msg: `Server Error on ExpenseRoute: ${error}` });
    }
  })
  .post(async (req,res)=>{
    try {
      await expenseDB.create(req.body)
      console.log("Expense added")
      res.json({msg:"expenses added"})
    } catch (error) {
      res.status(300).json({msg:`Server Error : ${err}`})
    }
  })

expenseRoute.route('/upload')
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
  expenseRoute.get('/image/:filename', (req, res) => {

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
expenseRoute.route("/update")
  .post(async(req,res)=>{
    try {
      const {expenseDate, category, paymentMethod, vendor, description, receiptImage, id, amount} = req.body
      await expenseDB.update({expenseDate, category,paymentMethod,vendor,description, vendor, receiptImage, amount }, {where:{id:id}})
      console.log("Update Expense....")
      res.json({msg:"Update Success"})
    } catch (error) {
      console.log(`Error on expenseRoute update : ${error}`)
    }
  })
  expenseRoute.route("/delete")
    .post(async (req,res)=>{
      try {
        await expenseDB.destroy({where:{id:req.body.id}})
        console.log(`${req.method} on ${req.url}`)
        res.json({msg:"Delete Success"})
      } catch (error) {
        console.log(`Errorr on /Delete Route ${error}`)
        res.json(error)
      }
    })

module.exports = expenseRoute;
